"""
realtime_capture.py
Continuously capture packets using tshark, save to .pcap, and process for model training.
Requires: tshark installed and in PATH, pyshark, pandas
"""
import subprocess
import time
import os
from collect_data import extract_features
from train_model import train

CAPTURE_DIR = 'ml/captures'
PCAP_FILE = os.path.join(CAPTURE_DIR, 'realtime.pcap')
CSV_FILE = os.path.join(CAPTURE_DIR, 'realtime.csv')

os.makedirs(CAPTURE_DIR, exist_ok=True)

# Capture packets for a fixed duration (e.g., 10 seconds)
def capture_packets(duration=10):
    print(f"Capturing packets for {duration} seconds...")
    cmd = [
        'tshark',
        '-a', f'duration:{duration}',
        '-w', PCAP_FILE
    ]
    subprocess.run(cmd)
    print(f"Saved capture to {PCAP_FILE}")

if __name__ == "__main__":
    while True:
        capture_packets(duration=10)
        extract_features(PCAP_FILE, CSV_FILE)
        # Append new data to main packets.csv
        import pandas as pd
        new_df = pd.read_csv(CSV_FILE)
        main_csv = 'ml/packets.csv'
        if os.path.exists(main_csv):
            main_df = pd.read_csv(main_csv)
            combined_df = pd.concat([main_df, new_df], ignore_index=True)
        else:
            combined_df = new_df
        combined_df.to_csv(main_csv, index=False)
        print(f"Appended new data to {main_csv}")
        # Retrain model
        train()
        print("Model retrained with new data.")
        # Wait before next capture
        time.sleep(10)
