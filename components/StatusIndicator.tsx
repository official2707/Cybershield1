'use client';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'warning' | 'error';
  label: string;
  value?: string | number;
}

export default function StatusIndicator({ status, label, value }: StatusIndicatorProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'text-green-400 border-green-400 shadow-green-400/20';
      case 'offline':
        return 'text-gray-400 border-gray-400 shadow-gray-400/20';
      case 'warning':
        return 'text-yellow-400 border-yellow-400 shadow-yellow-400/20';
      case 'error':
        return 'text-red-400 border-red-400 shadow-red-400/20';
      default:
        return 'text-cyan-400 border-cyan-400 shadow-cyan-400/20';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'online':
        return 'ri-checkbox-circle-fill';
      case 'offline':
        return 'ri-close-circle-fill';
      case 'warning':
        return 'ri-error-warning-fill';
      case 'error':
        return 'ri-alarm-warning-fill';
      default:
        return 'ri-information-fill';
    }
  };

  return (
    <div className={`border rounded-lg p-4 bg-black/40 backdrop-blur-sm hover:shadow-lg transition-all duration-300 ${getStatusColor()}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <i className={`${getStatusIcon()} text-2xl w-6 h-6 flex items-center justify-center`}></i>
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider">{label}</h3>
            {value && <p className="text-lg font-mono">{value}</p>}
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full animate-pulse ${status === 'online' ? 'bg-green-400' : status === 'warning' ? 'bg-yellow-400' : status === 'error' ? 'bg-red-400' : 'bg-gray-400'}`}></div>
      </div>
    </div>
  );
}