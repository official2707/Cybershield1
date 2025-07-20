'use client';

import { useState, useEffect } from 'react';

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function TerminalWindow({ title = 'Terminal', children, className = '' }: TerminalWindowProps) {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`bg-black/90 border border-green-400/50 rounded-lg ${className}`}>
      <div className="bg-gray-900/50 border-b border-green-400/30 px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-green-400 text-sm ml-4" style={{ fontFamily: 'VT323, monospace' }}>
            {title}
          </span>
        </div>
        <span className="text-green-400/70 text-sm" style={{ fontFamily: 'VT323, monospace' }}>
          {currentTime}
        </span>
      </div>
      <div className="p-4 text-green-400" style={{ fontFamily: 'VT323, monospace' }}>
        {children}
      </div>
    </div>
  );
}