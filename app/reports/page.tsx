"use client";

import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/reports')
      .then(r => r.json())
      .then(data => setReports(Array.isArray(data) ? data : data.reports || []))
      .catch(() => setReports([]));
  }, []);

  return (
    <Layout>
      <div className="min-h-screen px-6 py-12">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">Detection Reports</h1>
        <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
          <table className="w-full">
            <thead>
              <tr className="text-cyan-300">
                <th className="text-left px-4 py-2">Report ID</th>
                <th className="text-left px-4 py-2">Filename</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r: any) => (
                <tr key={r.id} className="hover:bg-gray-900/20">
                  <td className="px-4 py-3 font-mono text-green-300">{r.id}</td>
                  <td className="px-4 py-3">{r.filename}</td>
                  <td className="px-4 py-3 text-cyan-300">{r.status}</td>
                  <td className="px-4 py-3 text-cyan-300">{r.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
