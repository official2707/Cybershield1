'use client';

interface CyberButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export default function CyberButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false 
}: CyberButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black hover:shadow-cyan-400/50';
      case 'secondary':
        return 'border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-black hover:shadow-pink-500/50';
      case 'danger':
        return 'border-red-500 text-red-500 hover:bg-red-500 hover:text-black hover:shadow-red-500/50';
      default:
        return 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black hover:shadow-cyan-400/50';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2 text-sm';
      case 'md':
        return 'px-6 py-3 text-base';
      case 'lg':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-6 py-3 text-base';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        bg-transparent border-2 font-bold uppercase tracking-wider
        transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
}