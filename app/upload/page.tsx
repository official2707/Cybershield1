'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '../../components/Layout';
import CyberButton from '../../components/CyberButton';
import TerminalWindow from '../../components/TerminalWindow';

export default function UploadPage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [processingStatus, setProcessingStatus] = useState<string>('');
  const [reportId, setReportId] = useState<string | null>(null);
  const [reportData, setReportData] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);

  const handleFileUpload = (event: any) => {
    const file = event.target.files[0];
    if (file && (file.name.endsWith('.cap') || file.name.endsWith('.pcap') || file.name.endsWith('.pcapng') || file.name.endsWith('.csv'))) {
      setUploadedFile(file);
      setErrorMessage('');
      setTerminalOutput([`$ File selected: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`]);
    } else {
      setErrorMessage('Please upload a valid file (.cap, .pcap, .pcapng, or .csv)');
    }
  };

  const handleProcessFile = async () => {
    if (!uploadedFile) return;

    setIsUploading(true);
    setTerminalOutput(prev => [...prev, '$ Uploading file to detection engine...']);
    setProcessingStatus('Uploading...');

    try {
      const formData = new FormData();
      formData.append('file', uploadedFile);

      const response = await fetch('/api/start-detection', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Upload failed: ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      const uploadReportId = data.report_id;
      setReportId(uploadReportId);
      setReportData(null);
      setTerminalOutput(prev => [...prev, `$ Report ID: ${uploadReportId}`]);
      setTerminalOutput(prev => [...prev, '$ File uploaded successfully! Processing with ML model...']);
      setProcessingStatus('Processing with DDoS Detection Model...');

      // Poll for results
      let isProcessing = true;
      let attempts = 0;
      const maxAttempts = 60;

      while (isProcessing && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        attempts++;

        try {
          const statusResponse = await fetch(`/api/reports/${uploadReportId}`);
          if (statusResponse.ok) {
            const statusReport = await statusResponse.json();
            const status = statusReport.status;
            setReportData(statusReport);

            setTerminalOutput(prev => [...prev, `$ Status: ${status} (${attempts}/${maxAttempts})`]);
            setProcessingStatus(`Status: ${status}...`);

            if (status === 'done' || status === 'failed') {
              isProcessing = false;
              setIsUploading(false);

              if (status === 'done') {
                setTerminalOutput(prev => [...prev, '$ Analysis complete! Report available below.']);
                setProcessingStatus('Analysis complete.');
              } else {
                const errorInfo = statusReport.summary?.error || 'Unknown error';
                setTerminalOutput(prev => [...prev, `$ ERROR: ${errorInfo}`]);
                setErrorMessage(`Processing failed: ${errorInfo}`);
                setProcessingStatus('Processing failed.');
              }
            }
          } else {
            throw new Error(`Status check failed: ${statusResponse.statusText}`);
          }
        } catch (pollError) {
          const pollMsg = pollError instanceof Error ? pollError.message : 'Unknown polling error';
          setTerminalOutput(prev => [...prev, `$ Poll error: ${pollMsg}`]);
        }
      }

      if (isProcessing) {
        setTerminalOutput(prev => [...prev, '$ Processing timeout. Check /reports page for status.']);
        setIsUploading(false);
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      setErrorMessage(`Error: ${errorMsg}`);
      setTerminalOutput(prev => [...prev, `$ Error: ${errorMsg}`]);
      setIsUploading(false);
      setProcessingStatus('');
    }
  };

  const handleViewResults = () => {
    if (reportId) {
      router.push(`/reports/${reportId}`);
    }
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
              Upload .cap/.pcap files for advanced DDoS detection and analysis
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">File Upload</h3>
                
                <div className="border-2 border-dashed border-cyan-400/50 rounded-lg p-8 text-center hover:border-cyan-400 transition-colors">
                  <i className="ri-upload-cloud-2-line text-6xl text-cyan-400 mb-4 w-16 h-16 flex items-center justify-center mx-auto"></i>
                  <p className="text-cyan-300 mb-4">Drop your .cap/.pcap files here or click to browse</p>
                  <input
                    type="file"
                    accept=".cap,.pcap,.pcapng,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    disabled={isUploading}
                  />
                  <CyberButton 
                    onClick={() => document.getElementById('file-upload')?.click()}
                    disabled={isUploading}
                  >
                    {isUploading ? 'PROCESSING...' : 'SELECT FILE'}
                  </CyberButton>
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

                    {!isUploading && (
                      <CyberButton
                        onClick={handleProcessFile}
                        variant="secondary"
                        className="w-full"
                      >
                        PROCESS WITH ML MODEL
                      </CyberButton>
                    )}
                  </div>
                )}

                {errorMessage && (
                  <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
                    <p className="text-red-400">{errorMessage}</p>
                  </div>
                )}
              </div>

              {/* Processing Status */}
              {(isUploading || processingStatus) && (
                <TerminalWindow title="Detection Engine" className="h-96">
                  <div className="space-y-2">
                    {terminalOutput.map((line, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="text-green-400">$</span>
                        <span className="text-green-300">{line}</span>
                      </div>
                    ))}
                    {isUploading && (
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-400">&gt;</span>
                        <span className="text-yellow-300 animate-pulse">Processing...</span>
                      </div>
                    )}
                  </div>
                </TerminalWindow>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {reportId && (
                <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Analysis Report</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-cyan-300 text-sm">Report ID</p>
                      <p className="text-green-400 font-mono text-xs break-all">{reportId}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-cyan-300 text-sm">Status</p>
                      <p className="text-yellow-400 font-semibold capitalize">
                        {processingStatus || 'Pending'}
                      </p>
                    </div>
                    {reportData && reportData.summary && (
                      <div className="p-4 bg-gray-900/50 rounded-lg">
                        <p className="text-cyan-300 text-sm mb-3">Threat Analysis Summary</p>
                        <div className="space-y-2">
                          {Object.entries(reportData.summary).map(([attackType, count]) => {
                            const getAttackColor = (type: string) => {
                              switch (type.toLowerCase()) {
                                case 'ddos': return 'text-red-400 bg-red-500/10 border-red-500/30';
                                case 'bruteforce': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
                                case 'malware': return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
                                case 'portscan': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
                                case 'normal': return 'text-green-400 bg-green-500/10 border-green-500/30';
                                default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
                              }
                            };
                            
                            const getAttackIcon = (type: string) => {
                              switch (type.toLowerCase()) {
                                case 'ddos': return '⚠️';
                                case 'bruteforce': return '🔓';
                                case 'malware': return '🦠';
                                case 'portscan': return '🔍';
                                case 'normal': return '✅';
                                default: return '❓';
                              }
                            };

                            return (
                              <div key={attackType} className={`flex items-center justify-between p-3 rounded-lg border ${getAttackColor(attackType)}`}>
                                <div className="flex items-center space-x-3">
                                  <span className="text-lg">{getAttackIcon(attackType)}</span>
                                  <span className="font-semibold capitalize">{attackType}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm opacity-75">packets:</span>
                                  <span className="font-bold text-lg">{count as number}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-4 pt-3 border-t border-cyan-400/20">
                          <p className="text-xs text-cyan-400/70">
                            Total packets analyzed: {Object.values(reportData.summary).reduce((sum: number, count: number) => sum + count, 0)}
                          </p>
                        </div>
                      </div>
                    )}
                    {!isUploading && reportId && (
                      <CyberButton
                        onClick={handleViewResults}
                        className="w-full"
                        variant="secondary"
                      >
                        VIEW DETAILED RESULTS
                      </CyberButton>
                    )}
                  </div>
                </div>
              )}
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Supported Formats</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <span className="text-green-400 text-xl">✓</span>
                    <div>
                      <p className="text-cyan-300 font-semibold">.pcap / .cap</p>
                      <p className="text-cyan-400 text-sm">Network packet capture files</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-green-400 text-xl">✓</span>
                    <div>
                      <p className="text-cyan-300 font-semibold">.pcapng</p>
                      <p className="text-cyan-400 text-sm">NextGen packet capture format</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-green-400 text-xl">✓</span>
                    <div>
                      <p className="text-cyan-300 font-semibold">.csv</p>
                      <p className="text-cyan-400 text-sm">Extracted network features</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

