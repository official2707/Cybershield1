'use client';

import { useState } from 'react';
import Layout from '../../components/Layout';
import CyberButton from '../../components/CyberButton';
import TerminalWindow from '../../components/TerminalWindow';

export default function UploadPage() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleFileUpload = (event: any) => {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.cap')) {
      setUploadedFile(file);
      setIsUploading(true);
      setUploadProgress(0);

      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 200);
    }
  };

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysisResults({
        totalPackets: 15847,
        maliciousPackets: 23,
        suspiciousConnections: 7,
        protocolDistribution: [
          { protocol: 'TCP', count: 8945, percentage: 56.4 },
          { protocol: 'UDP', count: 4231, percentage: 26.7 },
          { protocol: 'ICMP', count: 1892, percentage: 11.9 },
          { protocol: 'HTTP', count: 779, percentage: 4.9 },
        ],
        threats: [
          { type: 'SYN Flood', severity: 'High', count: 15 },
          { type: 'Port Scan', severity: 'Medium', count: 5 },
          { type: 'DNS Amplification', severity: 'High', count: 3 },
        ]
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-cyan-400 mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>
              PACKET ANALYSIS
            </h1>
            <p className="text-xl text-cyan-300" style={{ fontFamily: 'VT323, monospace' }}>
              Upload .cap files for advanced DDoS pattern analysis
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">File Upload</h3>
                
                <div className="border-2 border-dashed border-cyan-400/50 rounded-lg p-8 text-center hover:border-cyan-400 transition-colors">
                  <i className="ri-upload-cloud-2-line text-6xl text-cyan-400 mb-4 w-16 h-16 flex items-center justify-center mx-auto"></i>
                  <p className="text-cyan-300 mb-4">Drop your .cap files here or click to browse</p>
                  <input
                    type="file"
                    accept=".cap,.pcap"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <CyberButton>SELECT FILE</CyberButton>
                  </label>
                </div>

                {uploadedFile && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="ri-file-line text-cyan-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                        <span className="text-cyan-300">{uploadedFile.name}</span>
                      </div>
                      <span className="text-green-400 text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>

                    {isUploading && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-cyan-400">Uploading...</span>
                          <span className="text-cyan-400">{Math.round(uploadProgress)}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-pink-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {!isUploading && uploadProgress === 100 && (
                      <CyberButton
                        onClick={handleRunAnalysis}
                        disabled={isAnalyzing}
                        variant="secondary"
                        className="w-full"
                      >
                        {isAnalyzing ? 'ANALYZING...' : 'RUN ANALYSIS'}
                      </CyberButton>
                    )}
                  </div>
                )}
              </div>

              {/* Analysis Status */}
              {isAnalyzing && (
                <TerminalWindow title="Analysis Engine" className="h-64">
                  <div className="space-y-2">
                    <div className="text-green-400">$ Loading packet capture file...</div>
                    <div className="text-green-400">$ Parsing network protocols...</div>
                    <div className="text-green-400">$ Running DDoS detection algorithms...</div>
                    <div className="text-green-400">$ Analyzing traffic patterns...</div>
                    <div className="text-green-400">$ Deep packet inspection in progress...</div>
                    <div className="text-yellow-400">$ Machine learning model processing...</div>
                    <div className="text-green-400 animate-pulse">$ Analysis completing... 78%</div>
                  </div>
                </TerminalWindow>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {analysisResults && (
                <>
                  <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Analysis Summary</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-400">{analysisResults.totalPackets.toLocaleString()}</div>
                        <div className="text-cyan-300 text-sm">Total Packets</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-red-400">{analysisResults.maliciousPackets}</div>
                        <div className="text-cyan-300 text-sm">Malicious Packets</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-400">{analysisResults.suspiciousConnections}</div>
                        <div className="text-cyan-300 text-sm">Suspicious Connections</div>
                      </div>
                      <div className="bg-gray-900/50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-pink-500">97.2%</div>
                        <div className="text-cyan-300 text-sm">Detection Accuracy</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Protocol Distribution</h3>
                    <div className="space-y-3">
                      {analysisResults.protocolDistribution.map((protocol, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-cyan-300 font-mono w-12">{protocol.protocol}</span>
                            <div className="flex-1 bg-gray-800 rounded-full h-2 w-48">
                              <div 
                                className="bg-gradient-to-r from-cyan-400 to-pink-500 h-2 rounded-full"
                                style={{ width: `${protocol.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-cyan-400 font-bold">{protocol.count.toLocaleString()}</div>
                            <div className="text-cyan-300 text-sm">{protocol.percentage}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-black/90 border border-red-400/50 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-red-400 mb-4">Detected Threats</h3>
                    <div className="space-y-3">
                      {analysisResults.threats.map((threat, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <i className="ri-shield-flash-line text-red-400 text-xl w-5 h-5 flex items-center justify-center"></i>
                            <div>
                              <div className="text-cyan-300 font-bold">{threat.type}</div>
                              <div className={`text-xs px-2 py-1 rounded ${
                                threat.severity === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {threat.severity} Risk
                              </div>
                            </div>
                          </div>
                          <div className="text-red-400 font-bold">{threat.count} instances</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {!analysisResults && !isAnalyzing && (
                <div className="bg-black/90 border border-gray-600/50 rounded-lg p-12 text-center">
                  <i className="ri-file-search-line text-6xl text-gray-600 mb-4 w-16 h-16 flex items-center justify-center mx-auto"></i>
                  <p className="text-gray-400">Upload a .cap file to begin analysis</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}