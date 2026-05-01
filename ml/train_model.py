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
    # Use attack_samples.csv if available, otherwise fall back to packets.csv
    import os
    csv_file = 'uploads/attack_samples.csv' if os.path.exists('uploads/attack_samples.csv') else 'packets.csv'
    df = pd.read_csv(csv_file)
    print(f"Training with {csv_file}")
    # Fill missing values
    df = df.fillna('None')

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

    # Encode categorical features using stable mapping dicts (persisted)
    feature_cols = ['src_ip', 'dst_ip', 'protocol', 'flag']
    feature_encoders = {}
    for col in feature_cols:
        cats = df[col].astype('category').cat.categories
        mapping = {str(cat): int(code) for code, cat in enumerate(cats)}
        feature_encoders[col] = mapping
        df[col] = df[col].map(lambda v: mapping.get(str(v), -1)).astype(int)

    # Encode label and keep inverse mapping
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
    # Persist encoders and mappings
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

if __name__ == "__main__":
    train()
