# Cyber Shield: DDoS Detection and Mitigation System - Project Report

## CHAPTER 1: INTRODUCTION

### 1.1 Introduction
Cyber Shield is an advanced cybersecurity system designed to detect and mitigate Distributed Denial of Service (DDoS) attacks in real-time. The system integrates machine learning algorithms with network traffic analysis to provide a comprehensive solution for protecting networks from cyber threats. Utilizing a web-based dashboard built with Next.js and a Python backend powered by FastAPI, Cyber Shield offers real-time monitoring, PCAP file analysis, and automated threat detection.

### 1.2 Problem Statement
With the increasing prevalence of DDoS attacks, traditional security measures are often insufficient to handle large-scale volumetric attacks. Current solutions may lack real-time analysis, require manual intervention, or fail to adapt to evolving attack patterns. There is a need for an intelligent, automated system that can analyze network traffic, classify threats using machine learning, and provide immediate mitigation strategies.

### 1.3 Objectives
- Develop a real-time DDoS detection system using machine learning
- Create an intuitive web interface for monitoring and analysis
- Implement automated threat classification and reporting
- Enable PCAP file upload and analysis capabilities
- Provide scalable architecture for network security monitoring

## CHAPTER 2: LITERATURE REVIEW

### 2.1 Introduction
This chapter reviews existing DDoS detection systems and compares them with the proposed Cyber Shield solution.

### 2.2 Existing System
Current DDoS detection systems include:
- Cloudflare's DDoS protection services
- Akamai's Kona Site Defender
- Traditional firewall-based solutions
- Signature-based intrusion detection systems

These systems typically rely on predefined rules, statistical analysis, or cloud-based filtering but may lack adaptive learning capabilities.

### 2.3 Proposed System
Cyber Shield proposes a machine learning-based approach that:
- Uses Random Forest classification for attack detection
- Provides real-time analysis of network packets
- Offers web-based monitoring and reporting
- Supports PCAP file analysis for forensic investigation

### 2.4 Comparison
| Feature | Existing Systems | Cyber Shield |
|---------|------------------|--------------|
| Real-time Detection | Limited | Yes |
| ML-based Classification | Some | Advanced |
| Web Interface | Basic | Comprehensive |
| PCAP Analysis | Manual | Automated |
| Cost | High | Open-source |

### 2.5 Limitations
- Dependency on quality training data
- Potential false positives in classification
- Resource requirements for real-time processing
- Limited to network-level analysis

### 2.6 Feasibility Study
The project is technically feasible using Python, Next.js, and existing ML libraries. Economically viable as an open-source solution. Operationally practical with standard hardware requirements.

## CHAPTER 3: BACKGROUND STUDY

### 3.1 Concepts
- **DDoS Attacks**: Distributed Denial of Service attacks overwhelm targets with traffic
- **Machine Learning Classification**: Using Random Forest to classify network packets
- **PCAP Analysis**: Packet capture file processing for network forensics
- **Real-time Monitoring**: Continuous network traffic analysis
- **Web Dashboard**: User interface for system monitoring and control

### 3.2 Technologies Used
- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Python, FastAPI, Scikit-learn, Pandas
- **Database**: SQLite for report storage
- **ML Libraries**: Scikit-learn, Joblib, Pandas, NumPy
- **Network Tools**: Scapy for packet analysis

## CHAPTER 4: DESIGN & ARCHITECTURE

### 4.1 System Architecture
```
[Network Traffic] → [Packet Capture] → [Preprocessing] → [ML Model] → [Classification] → [Dashboard]
                      ↓
                [Reports Database]
```

The system consists of:
- Frontend web application for user interaction
- Backend API server for processing requests
- ML model for threat detection
- Database for storing analysis results

### 4.2 Modules
1. **Data Collection Module**: Handles PCAP file upload and real-time capture
2. **Preprocessing Module**: Cleans and encodes network data
3. **ML Prediction Module**: Classifies packets using trained models
4. **Reporting Module**: Generates and stores analysis reports
5. **Dashboard Module**: Provides web interface for monitoring

## CHAPTER 5: SOFTWARE & HARDWARE REQUIREMENTS

### Software Requirements
- Operating System: Windows/Linux/macOS
- Python 3.8+
- Node.js 18+
- VS Code or similar IDE
- Git for version control
- Browser (Chrome/Firefox) for web interface

### Hardware Requirements
- Processor: Intel i5 or equivalent (4 cores minimum)
- RAM: 8GB minimum, 16GB recommended
- Storage: 50GB available space
- Network Interface: For packet capture capabilities

## CHAPTER 6: TECH STACK

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Python, FastAPI
- **Machine Learning**: Scikit-learn, Pandas, NumPy
- **Database**: SQLite
- **Deployment**: Local development server
- **Version Control**: Git

## CHAPTER 7: IMPLEMENTATION

### 7.1 Workflow
1. User uploads PCAP file or initiates real-time capture
2. System converts PCAP to CSV format
3. Data preprocessing and feature encoding
4. ML model prediction on packet data
5. Results displayed on dashboard with reports

### 7.2 Development Setup
```bash
# Frontend setup
npm install
npm run dev

# Backend setup
cd ml
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn serve_model:app --reload
```

### 7.3 Implementation

#### Frontend Dashboard (app/page.tsx)
```typescript
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '../components/Layout';
import CyberButton from '../components/CyberButton';
import GlitchText from '../components/GlitchText';
import TerminalWindow from '../components/TerminalWindow';
import StatusIndicator from '../components/StatusIndicator';

export default function Dashboard() {
  const router = useRouter();
  const [isDetecting, setIsDetecting] = useState(false);
  const [systemStatus, setSystemStatus] = useState('online');
  const [threatLevel, setThreatLevel] = useState('low');
  const [connectedDevices, setConnectedDevices] = useState(1247);
  const [blockedAttacks, setBlockedAttacks] = useState(892);
  const [terminalOutput, setTerminalOutput] = useState([
    '> System initialized...',
    '> Loading neural network models...',
    '> DDoS detection algorithms ready',
    '> Monitoring network traffic...',
  ]);

  // Implementation continues...
```

#### ML Training (ml/train_model.py)
```python
"""
train_model.py
Script to train a machine learning model for cyberattack detection.
"""
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import joblib
import os

def train():
    df = pd.read_csv('packets.csv')
    df = df.fillna('None')
    feature_cols = ['src_ip', 'dst_ip', 'protocol', 'flag']
    feature_encoders = {}
    for col in feature_cols:
        cats = df[col].astype('category').cat.categories
        mapping = {str(cat): int(code) for code, cat in enumerate(cats)}
        feature_encoders[col] = mapping
        df[col] = df[col].map(lambda v: mapping.get(str(v), -1)).astype(int)

    label_cats = df['label'].astype('category').cat.categories
    label_mapping = {str(cat): int(code) for code, cat in enumerate(label_cats)}
    label_inverse = {v: k for k, v in label_mapping.items()}
    df['label'] = df['label'].map(lambda v: label_mapping.get(str(v), -1)).astype(int)
    X = df.drop('label', axis=1)
    y = df['label']
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)
    os.makedirs('model_artifacts', exist_ok=True)
    model_path = os.path.join('model_artifacts', 'cyberattack_model.pkl')
    encoders_path = os.path.join('model_artifacts', 'encoders.joblib')
    joblib.dump(clf, model_path)
    encoders = {
        'feature_encoders': feature_encoders,
        'label_mapping': label_mapping,
        'label_inverse': label_inverse,
    }
    joblib.dump(encoders, encoders_path)
    y_pred = clf.predict(X_test)
    print("Attack type mapping:")
    print(label_inverse)
    print(classification_report(y_test, y_pred))
```

#### Backend API (ml/serve_model.py)
```python
"""
serve_model.py
Serve the trained model using FastAPI for integration with Next.js frontend.
"""
from fastapi import FastAPI, UploadFile, File, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import joblib
from typing import List
import os
import uuid
import shutil
import json

from db import init_db, save_report, update_report, list_reports, get_report
from collect_data import pcap_to_csv

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
),

init_db()

model = None
encoders = None
try:
    model = joblib.load(os.path.join('model_artifacts', 'cyberattack_model.pkl'))
    encoders = joblib.load(os.path.join('model_artifacts', 'encoders.joblib'))
except Exception:
    model = None
    encoders = None

def _preprocess_df(df: pd.DataFrame) -> pd.DataFrame:
    df = df.fillna('None')
    feature_cols = ['src_ip', 'dst_ip', 'protocol', 'flag']
    if encoders and 'feature_encoders' in encoders:
        fe = encoders['feature_encoders']
        for col in feature_cols:
            if col in df.columns:
                mapping = fe.get(col, {})
                df[col] = df[col].map(lambda v: mapping.get(str(v), -1)).astype(int)
            else:
                df[col] = 0
    else:
        for col in feature_cols:
            if col in df.columns:
                df[col] = df[col].astype('category').cat.codes
            else:
                df[col] = 0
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
    attack_mapping = {0: 'DDoS', 1: 'BruteForce', 2: 'Malware', 3: 'Normal'}
    pred_labels = [attack_mapping.get(int(p), 'Unknown') for p in preds]
    return {'predictions': pred_labels, 'raw_predictions': [int(p) for p in preds.tolist()]}
```

### 7.4 Algorithms / Logic

#### DDoS Detection Algorithm
1. **Data Collection**: Capture network packets using Scapy or load PCAP files
2. **Preprocessing**: Extract features (IP addresses, protocol, flags, packet size)
3. **Feature Encoding**: Convert categorical data to numerical using mapping dictionaries
4. **Model Prediction**: Use trained Random Forest classifier to predict attack types
5. **Reporting**: Generate summary statistics and threat analysis

#### Random Forest Classification
- Ensemble learning method combining multiple decision trees
- Handles both categorical and numerical features
- Provides feature importance for attack pattern analysis
- Robust to overfitting with proper hyperparameter tuning

### 7.5 Testing

#### Unit Tests for ML Model
```python
import pandas as pd
from sklearn.metrics import classification_report
import joblib

def test_model():
    # Load test data
    test_df = pd.read_csv('test_packets.csv')
    model = joblib.load('model_artifacts/cyberattack_model.pkl')
    encoders = joblib.load('model_artifacts/encoders.joblib')
    
    # Preprocess
    X_test = preprocess(test_df.drop('label', axis=1))
    y_test = test_df['label']
    y_pred = model.predict(X_test)
    
    print("Classification Report:")
    print(classification_report(y_test, y_pred))
    return classification_report(y_test, y_pred, output_dict=True)
```

#### Integration Testing
- Test API endpoints with sample PCAP files
- Verify frontend-backend communication
- Validate report generation and storage
- Performance testing with large datasets

## CHAPTER 8: CONCLUSION

### Achievements
- Successfully implemented a machine learning-based DDoS detection system
- Created an intuitive web dashboard for real-time monitoring
- Achieved accurate threat classification with Random Forest algorithm
- Integrated PCAP analysis capabilities for forensic investigation
- Developed scalable architecture using modern web technologies

### Future Scope
- Integration with cloud platforms for distributed deployment
- Implementation of additional ML algorithms (Neural Networks, SVM)
- Real-time alerting system with email/SMS notifications
- Blockchain-based threat intelligence sharing
- Mobile application for remote monitoring
- Advanced visualization with interactive charts and graphs</content>
<parameter name="filePath">c:\Users\Harshit Sharma\OneDrive\Desktop\cybershield\cyber_shield_document.md