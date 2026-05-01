"use client";

import { useEffect, useState } from 'react';
import Layout from '../../../components/Layout';

type Report = {
  id: string;
  filename: string;
  status: string;
  created_at: string;
  summary?: any;
  results?: any;
};

export default function ReportDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/reports/${id}`)
      .then(r => r.json())
      .then(data => setReport(data))
      .catch(() => setReport(null));
  }, [id]);

  return (
    <Layout>
      <div className="min-h-screen px-6 py-12">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">Report {id}</h1>
        {!report && <div className="text-cyan-300">Loading or not found...</div>}
        {report && (
          <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
            <div className="mb-4">Filename: <span className="font-mono text-green-300">{report.filename}</span></div>
            <div className="mb-4">Status: <strong className={report.status === 'done' ? 'text-green-400' : report.status === 'failed' ? 'text-red-400' : 'text-yellow-400'}>{report.status}</strong></div>
            <div className="mb-6">Created: {report.created_at}</div>
            
            {report.summary && (
              <div className="mb-6">
                <h4 className="text-xl font-bold text-cyan-400 mb-4">Threat Analysis Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {Object.entries(report.summary).map(([attackType, count]) => {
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

                    const getAttackDescription = (type: string) => {
                      switch (type.toLowerCase()) {
                        case 'ddos': return 'Distributed Denial of Service';
                        case 'bruteforce': return 'Brute Force Authentication Attack';
                        case 'malware': return 'Malicious Software Activity';
                        case 'portscan': return 'Port Scanning Reconnaissance';
                        case 'normal': return 'Normal Network Traffic';
                        default: return 'Unknown Threat Type';
                      }
                    };

                    return (
                      <div key={attackType} className={`p-4 rounded-lg border ${getAttackColor(attackType)}`}>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">{getAttackIcon(attackType)}</span>
                          <div>
                            <h5 className="font-bold capitalize">{attackType}</h5>
                            <p className="text-xs opacity-75">{getAttackDescription(attackType)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-bold">{count as number}</span>
                          <span className="text-sm opacity-75 ml-1">packets</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-cyan-300 font-semibold">Total Packets Analyzed:</span>
                    <span className="text-cyan-400 font-bold text-xl">
                      {Object.values(report.summary).reduce((sum: number, count: number) => sum + count, 0)}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-cyan-400/70">
                    Analysis completed using Random Forest ML model trained on network traffic patterns
                  </div>
                </div>
              </div>
            )}
            
            {report.results && report.results.predictions && (
              <div className="mb-6">
                <h4 className="text-xl font-bold text-cyan-400 mb-4">Detailed Packet Analysis</h4>
                <div className="bg-black/80 p-4 rounded max-h-96 overflow-auto">
                  <div className="grid grid-cols-1 gap-2">
                    {report.results.rows.slice(0, 50).map((row: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-900/30 rounded text-xs">
                        <div className="flex items-center space-x-4">
                          <span className="text-cyan-400 font-mono">#{index + 1}</span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            report.results.predictions[index]?.toLowerCase() === 'normal' ? 'bg-green-500/20 text-green-400' :
                            report.results.predictions[index]?.toLowerCase() === 'ddos' ? 'bg-red-500/20 text-red-400' :
                            report.results.predictions[index]?.toLowerCase() === 'malware' ? 'bg-purple-500/20 text-purple-400' :
                            report.results.predictions[index]?.toLowerCase() === 'bruteforce' ? 'bg-orange-500/20 text-orange-400' :
                            report.results.predictions[index]?.toLowerCase() === 'portscan' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {report.results.predictions[index] || 'Unknown'}
                          </span>
                        </div>
                        <div className="text-cyan-300 font-mono">
                          {row.src_ip || 'N/A'} → {row.dst_ip || 'N/A'} ({row.protocol || 'N/A'})
                        </div>
                      </div>
                    ))}
                  </div>
                  {report.results.rows.length > 50 && (
                    <div className="mt-4 text-center text-cyan-400/70 text-sm">
                      ... and {report.results.rows.length - 50} more packets
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {!report.summary && !report.results && (
              <div>
                <h4 className="font-bold mb-2">Raw Data</h4>
                <pre className="text-xs bg-black/80 p-3 rounded max-h-64 overflow-auto">{JSON.stringify(report.summary || report.results || {}, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
