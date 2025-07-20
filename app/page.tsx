'use client';

import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import CyberButton from '../components/CyberButton';
import GlitchText from '../components/GlitchText';
import TerminalWindow from '../components/TerminalWindow';
import StatusIndicator from '../components/StatusIndicator';

export default function Dashboard() {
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

  const [trafficData, setTrafficData] = useState([
    { time: '00:00', normal: 45, suspicious: 12, blocked: 3 },
    { time: '00:05', normal: 52, suspicious: 8, blocked: 2 },
    { time: '00:10', normal: 48, suspicious: 15, blocked: 7 },
    { time: '00:15', normal: 41, suspicious: 22, blocked: 12 },
    { time: '00:20', normal: 55, suspicious: 18, blocked: 5 },
    { time: '00:25', normal: 49, suspicious: 25, blocked: 15 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setConnectedDevices(prev => prev + Math.floor(Math.random() * 10 - 5));
      setBlockedAttacks(prev => prev + Math.floor(Math.random() * 3));
      
      if (Math.random() < 0.3) {
        const newLog = [
          '> Packet analysis complete',
          '> Anomaly detected in traffic pattern',
          '> Running deep packet inspection...',
          '> Threat neutralized',
          '> System status: SECURE',
        ][Math.floor(Math.random() * 5)];
        
        setTerminalOutput(prev => [...prev.slice(-8), newLog]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleStartDetection = () => {
    setIsDetecting(true);
    setTerminalOutput(prev => [...prev, '> Starting enhanced DDoS detection...']);
    
    setTimeout(() => {
      setTerminalOutput(prev => [...prev, '> Deep learning models activated']);
      setThreatLevel('medium');
    }, 1000);
    
    setTimeout(() => {
      setTerminalOutput(prev => [...prev, '> Real-time analysis in progress...']);
      setIsDetecting(false);
    }, 3000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Hero Section */}
        <div className="relative px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-6xl font-bold mb-4 text-cyan-400" style={{ fontFamily: 'Orbitron, monospace' }}>
                <GlitchText text="CYBER SHIELD" className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500" />
              </h1>
              <p className="text-xl text-cyan-300 max-w-2xl mx-auto mb-8" style={{ fontFamily: 'VT323, monospace' }}>
                Advanced DDoS Detection & Mitigation System powered by AI and Machine Learning
              </p>
              <div className="flex justify-center space-x-4">
                <CyberButton
                  onClick={handleStartDetection}
                  disabled={isDetecting}
                  size="lg"
                  className="animate-pulse"
                >
                  {isDetecting ? 'DETECTING...' : 'START DETECTION'}
                </CyberButton>
                <CyberButton variant="secondary" size="lg">
                  VIEW REPORTS
                </CyberButton>
              </div>
            </div>
          </div>
        </div>

        {/* System Status Grid */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatusIndicator
              status={systemStatus as any}
              label="System Status"
              value="ONLINE"
            />
            <StatusIndicator
              status={threatLevel === 'low' ? 'online' : threatLevel === 'medium' ? 'warning' : 'error'}
              label="Threat Level"
              value={threatLevel.toUpperCase()}
            />
            <StatusIndicator
              status="online"
              label="Connected Devices"
              value={connectedDevices.toLocaleString()}
            />
            <StatusIndicator
              status="online"
              label="Blocked Attacks"
              value={blockedAttacks.toLocaleString()}
            />
          </div>

          {/* Main Dashboard Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Terminal Window */}
            <TerminalWindow title="System Monitor" className="h-96">
              <div className="space-y-2">
                {terminalOutput.map((line, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-green-400">$</span>
                    <span className="text-green-300">{line}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-2">
                  <span className="text-green-400">$</span>
                  <span className="text-green-300 animate-pulse">_</span>
                </div>
              </div>
            </TerminalWindow>

            {/* Traffic Chart Placeholder */}
            <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6 h-96">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Network Traffic Analysis</h3>
              <div className="h-64 bg-gray-900/50 rounded-lg p-4 relative overflow-hidden">
                <div className="absolute inset-0 flex items-end justify-around px-4 pb-4">
                  {trafficData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-8 bg-green-400 rounded-t animate-pulse"
                          style={{ height: `${data.normal}px` }}
                        ></div>
                        <div 
                          className="w-8 bg-yellow-400 animate-pulse"
                          style={{ height: `${data.suspicious}px` }}
                        ></div>
                        <div 
                          className="w-8 bg-red-400 rounded-b animate-pulse"
                          style={{ height: `${data.blocked}px` }}
                        ></div>
                      </div>
                      <span className="text-xs text-cyan-400" style={{ fontFamily: 'VT323, monospace' }}>
                        {data.time}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-4 right-4 text-sm text-cyan-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                      <span>Normal</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                      <span>Suspicious</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-400 rounded"></div>
                      <span>Blocked</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6" style={{ fontFamily: 'Orbitron, monospace' }}>
              Recent Security Events
            </h3>
            <div className="bg-black/90 border border-cyan-400/50 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-900/50">
                    <tr>
                      <th className="text-left px-6 py-3 text-cyan-400 font-bold">Time</th>
                      <th className="text-left px-6 py-3 text-cyan-400 font-bold">Event Type</th>
                      <th className="text-left px-6 py-3 text-cyan-400 font-bold">Source IP</th>
                      <th className="text-left px-6 py-3 text-cyan-400 font-bold">Severity</th>
                      <th className="text-left px-6 py-3 text-cyan-400 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {[
                      { time: '14:32:15', type: 'DDoS Attack', ip: '192.168.1.100', severity: 'High', status: 'Blocked' },
                      { time: '14:28:43', type: 'Port Scan', ip: '10.0.0.45', severity: 'Medium', status: 'Monitored' },
                      { time: '14:25:12', type: 'Malicious Packet', ip: '172.16.0.23', severity: 'Low', status: 'Filtered' },
                      { time: '14:22:08', type: 'Brute Force', ip: '203.0.113.12', severity: 'High', status: 'Blocked' },
                      { time: '14:19:55', type: 'Anomaly Detection', ip: '198.51.100.8', severity: 'Medium', status: 'Analyzed' },
                    ].map((event, index) => (
                      <tr key={index} className="hover:bg-gray-900/30 transition-colors">
                        <td className="px-6 py-4 text-green-400" style={{ fontFamily: 'VT323, monospace' }}>
                          {event.time}
                        </td>
                        <td className="px-6 py-4 text-cyan-300">{event.type}</td>
                        <td className="px-6 py-4 text-yellow-400" style={{ fontFamily: 'VT323, monospace' }}>
                          {event.ip}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            event.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                            event.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {event.severity}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-cyan-300">{event.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}