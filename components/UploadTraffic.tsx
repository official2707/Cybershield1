"use client";

import { useState, useEffect } from 'react';

type ReportSummary = {
  report_id: string;
  status: string;
};

export default function UploadTraffic() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [reportId, setReportId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    if (!reportId) return;
    setStatus('queued');
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/reports/${reportId}`);
        if (!res.ok) {
          setStatus('error');
          clearInterval(interval);
          return;
        }
        const data = await res.json();
        setStatus(data.status);
        if (data.status === 'done' || data.status === 'failed') {
          setSummary(data.summary || data.results);
          clearInterval(interval);
        }
      } catch (e) {
        setStatus('error');
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [reportId]);

  const handleSubmit = async () => {
    if (!file) return;
    setUploading(true);
    setReportId(null);
    setStatus('uploading');
    const fd = new FormData();
    fd.append('file', file, file.name);

    try {
      const res = await fetch('/api/start-detection', {
        method: 'POST',
        body: fd,
      });
      if (!res.ok) {
        const txt = await res.text();
        setStatus('error');
        console.error('Upload failed', txt);
        setUploading(false);
        return;
      }
      const data = await res.json();
      setReportId(data.report_id);
      setStatus('queued');
    } catch (e) {
      console.error(e);
      setStatus('error');
    }

    setUploading(false);
  };

  return (
    <div className="mt-8">
      <h4 className="text-cyan-300 font-bold mb-2">Upload Capture (PCAP or CSV)</h4>
      <div className="flex items-center space-x-4">
        <input
          type="file"
          accept=".pcap,.pcapng,.csv"
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          className="text-sm text-cyan-300"
        />
        <button
          onClick={handleSubmit}
          disabled={!file || uploading}
          className="px-4 py-2 bg-cyan-500 rounded disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : 'Start Detection'}
        </button>
      </div>

      {reportId && (
        <div className="mt-4 text-sm text-cyan-300">
          <div>Report ID: <span className="font-mono text-green-300">{reportId}</span></div>
          <div>Status: <strong>{status}</strong></div>
          {summary && (
            <div className="mt-2">
              <h5 className="font-bold">Summary</h5>
              <pre className="text-xs bg-black/80 p-3 rounded max-h-48 overflow-auto">{JSON.stringify(summary, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
