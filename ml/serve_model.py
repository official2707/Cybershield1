"""
serve_model.py
Serve the trained model using FastAPI for integration with Next.js frontend.
Provides endpoints to start detection runs and list/get saved reports.
"""
import os
import sys

# Ensure the repository root is on sys.path so the ml package can be imported cleanly
# when running from either the repo root or the ml directory.
repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if repo_root not in sys.path:
    sys.path.insert(0, repo_root)

from fastapi import FastAPI, UploadFile, File, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import joblib
from typing import List
import uuid
import shutil
import json
from collections import Counter
from datetime import datetime
import numpy as np

from ml.db import init_db, save_report, update_report, list_reports, get_report
from ml.collect_data import pcap_to_csv

# Custom JSON encoder to handle numpy/pandas types
class SafeJSONEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, float):
            if np.isnan(obj) or np.isinf(obj):
                return None
            return obj
        if isinstance(obj, (np.integer, np.floating)):
            if np.isnan(obj) or np.isinf(obj):
                return None
            return float(obj)
        elif isinstance(obj, np.ndarray):
            return obj.tolist()
        elif isinstance(obj, pd.Series):
            return obj.tolist()
        elif isinstance(obj, (datetime, np.datetime64)):
            return str(obj)
        return super().default(obj)

    def iterencode(self, o, _one_shot=False):
        def sanitize(value):
            if isinstance(value, dict):
                return {k: sanitize(v) for k, v in value.items()}
            if isinstance(value, list):
                return [sanitize(v) for v in value]
            if isinstance(value, tuple):
                return tuple(sanitize(v) for v in value)
            if isinstance(value, float):
                if np.isnan(value) or np.isinf(value):
                    return None
                return value
            if isinstance(value, (np.integer, np.floating)):
                if np.isnan(value) or np.isinf(value):
                    return None
                return value.item()
            if isinstance(value, (np.ndarray, pd.Series)):
                return sanitize(value.tolist())
            if isinstance(value, (datetime, np.datetime64)):
                return str(value)
            return value

        return super().iterencode(sanitize(o), _one_shot=_one_shot)

app = FastAPI()

# Override JSONResponse to use custom encoder
class CustomJSONResponse(JSONResponse):
    def render(self, content):
        return json.dumps(content, cls=SafeJSONEncoder, allow_nan=False).encode('utf-8')

# Allow local frontend to call this API during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure DB exists
init_db()

# Load model and encoders saved by training
model = None
encoders = None
try:
    model = joblib.load(os.path.join('model_artifacts', 'cyberattack_model.pkl'))
    encoders = joblib.load(os.path.join('model_artifacts', 'encoders.joblib'))
except Exception:
    model = None
    encoders = None


@app.get('/health')
def health_check():
    """Health check endpoint for container orchestration (GCP Cloud Run, GKE, etc.)"""
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "encoders_loaded": encoders is not None,
        "service": "cybershield-ml"
    }


def _preprocess_df(df: pd.DataFrame) -> pd.DataFrame:
    # Drop label column if it exists (from uploaded CSV files)
    if 'label' in df.columns:
        df = df.drop('label', axis=1)

    df = df.fillna('None')
    feature_cols = ['src_ip', 'dst_ip', 'protocol', 'flag']

    # Add DDoS detection features
    if len(df) > 1:
        # Count SYN packets to same destination (potential SYN flood)
        syn_to_dst = df[df['flag'] == 'SYN'].groupby('dst_ip').size()
        df['syn_flood_score'] = df.apply(lambda row: syn_to_dst.get(row['dst_ip'], 0) if row['flag'] == 'SYN' else 0, axis=1)

        # High packet rate to same destination
        dst_counts = df['dst_ip'].value_counts()
        df['dst_packet_rate'] = df['dst_ip'].map(dst_counts)

        # Small packet sizes (typical of DDoS)
        df['small_packet'] = (df['packet_size'] < 100).astype(int)

        # Same source port pattern (could indicate spoofing)
        if 'src_port' in df.columns:
            src_port_counts = df['src_port'].value_counts()
            df['src_port_freq'] = df['src_port'].map(src_port_counts)
        else:
            df['src_port_freq'] = 1
    else:
        df['syn_flood_score'] = 0
        df['dst_packet_rate'] = 1
        df['small_packet'] = 0
        df['src_port_freq'] = 1

    if encoders and 'feature_encoders' in encoders:
        fe = encoders['feature_encoders']
        for col in feature_cols:
            if col in df.columns:
                mapping = fe.get(col, {})
                df[col] = df[col].map(lambda v: mapping.get(str(v), -1)).astype(int)
            else:
                df[col] = 0
    else:
        # Fallback: categorical as codes (best-effort)
        for col in feature_cols:
            if col in df.columns:
                df[col] = df[col].astype('category').cat.codes
            else:
                df[col] = 0

    # Ensure packet_size exists and is numeric
    if 'packet_size' in df.columns:
        df['packet_size'] = pd.to_numeric(df['packet_size'], errors='coerce').fillna(0).astype(int)
    else:
        df['packet_size'] = 0

    return df


@app.post('/predict')
def predict(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(status_code=500, detail='Model not available')
    df = pd.read_csv(file.file)
    X = _preprocess_df(df)
    preds = model.predict(X)
    if encoders and 'label_inverse' in encoders:
        attack_mapping = encoders['label_inverse']
    else:
        attack_mapping = {0: 'DDoS', 1: 'BruteForce', 2: 'Malware', 3: 'Normal', 4: 'PortScan'}
    pred_labels = [attack_mapping.get(int(p), 'Unknown') for p in preds]
    return {'predictions': pred_labels, 'raw_predictions': [int(p) for p in preds.tolist()]}


def _process_file_and_save_report(path: str, report_id: str):
    try:
        print(f"[Report {report_id}] Processing file: {path}")
        
        # If the uploaded file is a pcap, convert to CSV first
        if path.lower().endswith(('.pcap', '.pcapng')):
            print(f"[Report {report_id}] Converting PCAP to CSV...")
            csv_path = path + '.csv'
            pcap_to_csv(path, csv_path)
            df = pd.read_csv(csv_path)
        else:
            # read CSV
            print(f"[Report {report_id}] Reading CSV file...")
            df = pd.read_csv(path)
        
        print(f"[Report {report_id}] Loaded {len(df)} records. Preprocessing...")
        X = _preprocess_df(df)
        
        if model is not None:
            print(f"[Report {report_id}] Running predictions...")
            preds = model.predict(X)
        else:
            print(f"[Report {report_id}] ERROR: Model not loaded!")
            preds = []
        
        # Use inverse label mapping if available
        if encoders and 'label_inverse' in encoders:
            attack_mapping = encoders['label_inverse']
        else:
            attack_mapping = {0: 'DDoS', 1: 'BruteForce', 2: 'Malware', 3: 'Normal', 4: 'PortScan'}
        
        labels = [attack_mapping.get(int(p), 'Unknown') for p in preds]
        print(f"[Report {report_id}] Predictions complete. Summary: {dict(Counter(labels))}")
        
        # summary counts
        summary = dict(Counter(labels))
        rows = df.where(pd.notnull(df), None).to_dict(orient='records')
        rows = json.loads(json.dumps(rows, cls=SafeJSONEncoder))
        results = {'predictions': labels, 'rows': rows}
        update_report(report_id, status='done', summary=summary, results=results)
        print(f"[Report {report_id}] Report saved successfully!")
    except Exception as e:
        print(f"[Report {report_id}] ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
        update_report(report_id, status='failed', summary={'error': str(e), 'traceback': traceback.format_exc()})


@app.post('/start-detection')
async def start_detection(background_tasks: BackgroundTasks, file: UploadFile = File(...)):
    # Accept CSV uploads for features
    filename = file.filename or 'upload.csv'
    # Accept CSV and pcap files
    if not filename.lower().endswith(('.csv', '.pcap', '.pcapng')):
        raise HTTPException(status_code=400, detail='Only CSV or PCAP uploads supported')
    os.makedirs('uploads', exist_ok=True)
    fid = str(uuid.uuid4())
    save_path = os.path.join('uploads', f"{fid}_{filename}")
    with open(save_path, 'wb') as out:
        shutil.copyfileobj(file.file, out)
    report_id = str(uuid.uuid4())
    save_report(report_id, filename, 'queued')
    # background processing
    update_report(report_id, status='processing')
    background_tasks.add_task(_process_file_and_save_report, save_path, report_id)
    return {'report_id': report_id}


@app.get('/reports')
def api_list_reports():
    reports = list_reports()
    return CustomJSONResponse(reports)


@app.get('/reports/{report_id}')
def api_get_report(report_id: str):
    r = get_report(report_id)
    if not r:
        raise HTTPException(status_code=404, detail='Report not found')
    return CustomJSONResponse(r)

# To run from repository root:
# uvicorn ml.serve_model:app --reload --host 0.0.0.0 --port 8000
