'use client';

import { useState } from 'react';
import Layout from '../../components/Layout';
import CyberButton from '../../components/CyberButton';
import TerminalWindow from '../../components/TerminalWindow';

type ScanResults = {
  fileName: string;
  fileSize: number;
  fileType: string;
  isValid: boolean;
  isCorrupt: boolean;
  scanTime: string;
  details: {
    entropy: number;
    signatures: number;
    checksum: string;
    structure: string;
  };
};

export default function ScannerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<ScanResults | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scanProgress, setScanProgress] = useState(0);

  const handleFileUpload = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setScanResults(null);
    }
  };

  const handleScan = () => {
    if (!uploadedFile) return;
    
    setIsScanning(true);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          
          // Simulate scan results
          const isCorrupt = Math.random() < 0.3;
          setScanResults({
            fileName: uploadedFile.name,
            fileSize: uploadedFile.size,
            fileType: uploadedFile.type || 'Unknown',
            isValid: !isCorrupt,
            isCorrupt: isCorrupt,
            scanTime: new Date().toLocaleString(),
            details: {
              entropy: Math.random() * 8,
              signatures: Math.floor(Math.random() * 50),
              checksum: Math.random().toString(36).substring(2, 15),
              structure: isCorrupt ? 'Malformed' : 'Valid'
            }
          });
          
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 100);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-cyan-400 mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>
              CORRUPT FILE SCANNER
            </h1>
            <p className="text-xl text-cyan-300" style={{ fontFamily: 'VT323, monospace' }}>
              Advanced file integrity analysis and corruption detection
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload and Scan Section */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">File Upload</h3>
                
                <div className="border-2 border-dashed border-cyan-400/50 rounded-lg p-8 text-center hover:border-cyan-400 transition-colors">
                  <i className="ri-file-upload-line text-6xl text-cyan-400 mb-4 w-16 h-16 flex items-center justify-center mx-auto"></i>
                  <p className="text-cyan-300 mb-4">Upload any file type for corruption analysis</p>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    <CyberButton>BROWSE FILES</CyberButton>
                  </button>
                </div>

                {uploadedFile && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="ri-file-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                        <div>
                          <div className="text-cyan-300">{uploadedFile.name}</div>
                          <div className="text-cyan-400 text-sm">{(uploadedFile.size / 1024).toFixed(2)} KB</div>
                        </div>
                      </div>
                      <CyberButton
                        onClick={handleScan}
                        disabled={isScanning}
                        variant="secondary"
                        size="sm"
                      >
                        {isScanning ? 'SCANNING...' : 'SCAN FILE'}
                      </CyberButton>
                    </div>

                    {isScanning && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-cyan-400">Scanning Progress</span>
                          <span className="text-cyan-400">{Math.round(scanProgress)}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-pink-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${scanProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Scan Process Terminal */}
              {isScanning && (
                <TerminalWindow title="File Scanner" className="h-64">
                  <div className="space-y-2">
                    <div className="text-green-400">$ Initializing file scanner...</div>
                    <div className="text-green-400">$ Loading file into memory buffer...</div>
                    <div className="text-green-400">$ Analyzing file structure...</div>
                    <div className="text-green-400">$ Checking file headers...</div>
                    <div className="text-green-400">$ Calculating entropy values...</div>
                    <div className="text-yellow-400">$ Running corruption detection algorithms...</div>
                    <div className="text-green-400">$ Validating file integrity...</div>
                    <div className="text-cyan-400 animate-pulse">$ Generating scan report...</div>
                  </div>
                </TerminalWindow>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {scanResults && (
                <>
                  <div className={`bg-black/90 border rounded-lg p-6 ${
                    scanResults.isValid ? 'border-green-400/50' : 'border-red-400/50'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-cyan-400">Scan Results</h3>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                        scanResults.isValid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        <i className={`${scanResults.isValid ? 'ri-checkbox-circle-fill' : 'ri-close-circle-fill'} w-4 h-4 flex items-center justify-center`}></i>
                        <span className="font-bold">
                          {scanResults.isValid ? 'VALID' : 'CORRUPTED'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-sm text-cyan-300 mb-1">File Name</div>
                        <div className="text-cyan-400 font-mono text-sm">{scanResults.fileName}</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-sm text-cyan-300 mb-1">File Size</div>
                        <div className="text-cyan-400 font-mono">{(scanResults.fileSize / 1024).toFixed(2)} KB</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-sm text-cyan-300 mb-1">File Type</div>
                        <div className="text-cyan-400 font-mono">{scanResults.fileType}</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-sm text-cyan-300 mb-1">Scan Time</div>
                        <div className="text-cyan-400 font-mono text-sm">{scanResults.scanTime}</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Detailed Analysis</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <i className="ri-bar-chart-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                          <span className="text-cyan-300">File Entropy</span>
                        </div>
                        <span className="text-cyan-400 font-mono">{scanResults.details.entropy.toFixed(3)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <i className="ri-fingerprint-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                          <span className="text-cyan-300">Signatures Matched</span>
                        </div>
                        <span className="text-cyan-400 font-mono">{scanResults.details.signatures}</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <i className="ri-shield-check-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                          <span className="text-cyan-300">Checksum</span>
                        </div>
                        <span className="text-cyan-400 font-mono">{scanResults.details.checksum}</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <i className="ri-file-code-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                          <span className="text-cyan-300">File Structure</span>
                        </div>
                        <span className={`font-mono px-2 py-1 rounded text-xs ${
                          scanResults.details.structure === 'Valid' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {scanResults.details.structure}
                        </span>
                      </div>
                    </div>
                  </div>

                  {scanResults.isCorrupt && (
                    <div className="bg-black/90 border border-red-400/50 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-red-400 mb-4">Corruption Details</h3>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3 p-3 bg-red-900/20 rounded-lg">
                          <i className="ri-error-warning-line text-red-400 text-xl w-5 h-5 flex items-center justify-center mt-1"></i>
                          <div>
                            <div className="text-red-400 font-bold">File Header Corruption</div>
                            <div className="text-red-300 text-sm">Invalid magic bytes detected in file header</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-red-900/20 rounded-lg">
                          <i className="ri-error-warning-line text-red-400 text-xl w-5 h-5 flex items-center justify-center mt-1"></i>
                          <div>
                            <div className="text-red-400 font-bold">Checksum Mismatch</div>
                            <div className="text-red-300 text-sm">File integrity check failed</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {!scanResults && !isScanning && (
                <div className="bg-black/90 border border-gray-600/50 rounded-lg p-12 text-center">
                  <i className="ri-file-search-line text-6xl text-gray-600 mb-4 w-16 h-16 flex items-center justify-center mx-auto"></i>
                  <p className="text-gray-400">Upload a file to begin corruption analysis</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}