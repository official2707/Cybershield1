#!/usr/bin/env python3
"""
Test script to verify the file upload and detection API works
"""
import requests
import json
import time
import sys

BASE_URL = "http://localhost:8000"

def test_upload():
    print("[TEST] Starting file upload test...")
    
    # Test with CSV file
    try:
        with open('uploads/attack_samples.csv', 'rb') as f:
            files = {'file': f}
            print("[TEST] Uploading attack_samples.csv...")
            response = requests.post(f"{BASE_URL}/start-detection", files=files)
            
        if response.status_code != 200:
            print(f"[ERROR] Upload failed: {response.status_code}")
            print(f"[ERROR] Response: {response.text}")
            return False
        
        data = response.json()
        report_id = data.get('report_id')
        print(f"[SUCCESS] File uploaded! Report ID: {report_id}")
        
        # Poll for results
        print("[TEST] Polling for results...")
        for attempt in range(30):
            time.sleep(1)
            status_response = requests.get(f"{BASE_URL}/reports/{report_id}")
            
            if status_response.status_code == 200:
                status_data = status_response.json()
                status = status_data.get('status')
                print(f"[STATUS] Attempt {attempt + 1}: {status}")
                
                if status == 'done':
                    summary = status_data.get('summary', {})
                    print(f"[SUCCESS] Detection complete!")
                    print(f"[RESULTS] {json.dumps(summary, indent=2)}")
                    return True
                elif status == 'failed':
                    error = status_data.get('summary', {}).get('error', 'Unknown')
                    print(f"[ERROR] Detection failed: {error}")
                    return False
            else:
                print(f"[ERROR] Status check failed: {status_response.status_code}")
        
        print("[ERROR] Detection timed out")
        return False
        
    except Exception as e:
        print(f"[ERROR] {str(e)}")
        return False

if __name__ == '__main__':
    success = test_upload()
    sys.exit(0 if success else 1)
