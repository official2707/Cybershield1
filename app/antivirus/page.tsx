'use client';

import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import CyberButton from '../../components/CyberButton';
import TerminalWindow from '../../components/TerminalWindow';

type Threat = {
  id: number;
  name: string;
  type: string;
  severity: string;
  location: string;
  status: string;
  action: string;
};

export default function AntivirusPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [threatsFound, setThreatsFound] = useState<Threat[]>([]);
  const [systemStats, setSystemStats] = useState({
    filesScanned: 0,
    threatsDetected: 0,
    quarantined: 0,
    cleaned: 0
  });

  const mockThreats = [
    {
      id: 1,
      name: 'Trojan.Win32.Emotet',
      type: 'Trojan',
      severity: 'High',
      location: 'C:\\Windows\\System32\\malware.exe',
      status: 'Quarantined',
      action: 'Delete'
    },
    {
      id: 2,
      name: 'Adware.Generic.PUP',
      type: 'Adware',
      severity: 'Medium',
      location: 'C:\\Program Files\\suspicious_app\\ad.dll',
      status: 'Detected',
      action: 'Clean'
    },
    {
      id: 3,
      name: 'Rootkit.Boot.Sector',
      type: 'Rootkit',
      severity: 'Critical',
      location: 'Master Boot Record',
      status: 'Blocked',
      action: 'Repair'
    },
    {
      id: 4,
      name: 'Spyware.Keylogger.X',
      type: 'Spyware',
      severity: 'High',
      location: 'C:\\Users\\temp\\keylog.sys',
      status: 'Removed',
      action: 'Complete'
    },
    {
      id: 5,
      name: 'Worm.Network.Conficker',
      type: 'Worm',
      severity: 'High',
      location: 'Network Traffic',
      status: 'Monitoring',
      action: 'Block'
    }
  ];

  const handleQuickScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setThreatsFound([]);
    setSystemStats({ filesScanned: 0, threatsDetected: 0, quarantined: 0, cleaned: 0 });

    const interval = setInterval(() => {
      setScanProgress(prev => {
        const newProgress = prev + Math.random() * 8;
        
        // Update stats during scan
        setSystemStats(prevStats => ({
          filesScanned: prevStats.filesScanned + Math.floor(Math.random() * 50),
          threatsDetected: prevStats.threatsDetected + (Math.random() < 0.1 ? 1 : 0),
          quarantined: prevStats.quarantined + (Math.random() < 0.05 ? 1 : 0),
          cleaned: prevStats.cleaned + (Math.random() < 0.03 ? 1 : 0)
        }));

        // Add threats randomly during scan
        if (Math.random() < 0.2 && threatsFound.length < mockThreats.length) {
          const nextThreat = mockThreats[threatsFound.length];
          if (nextThreat) {
            setThreatsFound(prev => [...prev, nextThreat]);
          }
        }

        if (newProgress >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setThreatsFound(mockThreats.slice(0, 3)); // Show subset of threats
          return 100;
        }
        return newProgress;
      });
    }, 200);
  };

  const handleThreatAction = (threatId: number, action: string) => {
    setThreatsFound(prev => 
      prev.map(threat => 
        threat.id === threatId 
          ? { ...threat, status: action === 'delete' ? 'Deleted' : action === 'quarantine' ? 'Quarantined' : 'Cleaned' }
          : threat
      )
    );
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-cyan-400 mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>
              ANTIVIRUS SCANNER
            </h1>
            <p className="text-xl text-cyan-300" style={{ fontFamily: 'VT323, monospace' }}>
              Advanced threat detection and malware elimination system
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Scan Controls */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Scan Options</h3>
                <div className="space-y-4">
                  <CyberButton
                    onClick={handleQuickScan}
                    disabled={isScanning}
                    className="w-full"
                  >
                    {isScanning ? 'SCANNING...' : 'QUICK SCAN'}
                  </CyberButton>
                  
                  <CyberButton
                    variant="secondary"
                    disabled={isScanning}
                    className="w-full"
                  >
                    FULL SYSTEM SCAN
                  </CyberButton>
                  
                  <CyberButton
                    variant="secondary"
                    disabled={isScanning}
                    className="w-full"
                  >
                    CUSTOM SCAN
                  </CyberButton>
                </div>
              </div>

              {/* System Stats */}
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Scan Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-cyan-300">Files Scanned</span>
                    <span className="text-cyan-400 font-mono">{systemStats.filesScanned.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300">Threats Detected</span>
                    <span className="text-red-400 font-mono">{systemStats.threatsDetected}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300">Quarantined</span>
                    <span className="text-yellow-400 font-mono">{systemStats.quarantined}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300">Cleaned</span>
                    <span className="text-green-400 font-mono">{systemStats.cleaned}</span>
                  </div>
                </div>
              </div>

              {/* Real-time Protection */}
              <div className="bg-black/90 border border-green-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">Real-time Protection</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">File System Monitor</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm">ACTIVE</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Network Shield</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm">ACTIVE</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300">Behavior Analysis</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scan Progress and Terminal */}
            <div className="space-y-6">
              {isScanning && (
                <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Scan Progress</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-cyan-400">Scanning System Files...</span>
                      <span className="text-cyan-400">{Math.round(scanProgress)}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-pink-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${scanProgress}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-cyan-300">
                      Current: C:\\Windows\\System32\\drivers\\...
                    </div>
                  </div>
                </div>
              )}

              <TerminalWindow title="Antivirus Engine" className="h-80">
                <div className="space-y-1">
                  <div className="text-green-400">$ CyberShield Antivirus Engine v3.2.1</div>
                  <div className="text-green-400">$ Virus definitions updated: 2024-01-15</div>
                  <div className="text-green-400">$ Heuristic engine: ACTIVE</div>
                  <div className="text-green-400">$ Cloud protection: ENABLED</div>
                  <div className="text-cyan-400">$ Real-time scanning: MONITORING</div>
                  {isScanning && (
                    <>
                      <div className="text-yellow-400">$ Scanning in progress...</div>
                      <div className="text-yellow-400">$ Checking file signatures...</div>
                      <div className="text-yellow-400">$ Running behavior analysis...</div>
                      <div className="text-red-400">$ Threat detected: Malware.Generic</div>
                      <div className="text-green-400">$ Threat neutralized successfully</div>
                    </>
                  )}
                  <div className="text-green-400 animate-pulse">$ Ready for commands...</div>
                </div>
              </TerminalWindow>
            </div>

            {/* Threat Detection Results */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-red-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-red-400 mb-4">Detected Threats</h3>
                {threatsFound.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {threatsFound.map((threat) => (
                      <div key={threat.id} className="bg-gray-900/50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <i className="ri-virus-line text-red-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                              <span className="text-red-400 font-bold">{threat.name}</span>
                            </div>
                            <div className="text-cyan-300 text-sm mb-1">{threat.type}</div>
                            <div className="text-cyan-400 text-xs font-mono">{threat.location}</div>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            threat.severity === 'Critical' ? 'bg-red-600/20 text-red-400' :
                            threat.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {threat.severity}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded ${
                            threat.status === 'Quarantined' ? 'bg-yellow-500/20 text-yellow-400' :
                            threat.status === 'Removed' ? 'bg-green-500/20 text-green-400' :
                            threat.status === 'Deleted' ? 'bg-green-500/20 text-green-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {threat.status}
                          </span>
                          
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleThreatAction(threat.id, 'quarantine')}
                              className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded hover:bg-yellow-500/30 transition-colors cursor-pointer"
                            >
                              Quarantine
                            </button>
                            <button
                              onClick={() => handleThreatAction(threat.id, 'delete')}
                              className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="ri-shield-check-line text-4xl text-green-400 mb-2 w-12 h-12 flex items-center justify-center mx-auto"></i>
                    <p className="text-green-400">No threats detected</p>
                    <p className="text-cyan-300 text-sm">Your system is secure</p>
                  </div>
                )}
              </div>

              {/* Recommended Actions */}
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Recommendations</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-blue-900/20 rounded-lg">
                    <i className="ri-information-line text-cyan-400 text-lg w-5 h-5 flex items-center justify-center mt-1"></i>
                    <div>
                      <div className="text-cyan-400 font-bold">Update Virus Definitions</div>
                      <div className="text-cyan-300 text-sm">Keep your antivirus signatures current</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 bg-blue-900/20 rounded-lg">
                    <i className="ri-shield-line text-cyan-400 text-lg w-5 h-5 flex items-center justify-center mt-1"></i>
                    <div>
                      <div className="text-cyan-400 font-bold">Enable Real-time Protection</div>
                      <div className="text-cyan-300 text-sm">Continuous monitoring for maximum security</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 bg-blue-900/20 rounded-lg">
                    <i className="ri-time-line text-cyan-400 text-lg w-5 h-5 flex items-center justify-center mt-1"></i>
                    <div>
                      <div className="text-cyan-400 font-bold">Schedule Regular Scans</div>
                      <div className="text-cyan-300 text-sm">Automated weekly system scans</div>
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