'use client';

import { useEffect, useState } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = '' }: GlitchTextProps) {
  const [glitchText, setGlitchText] = useState(text);

  useEffect(() => {
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const interval = setInterval(() => {
      if (Math.random() < 0.1) {
        const randomIndex = Math.floor(Math.random() * text.length);
        const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
        const newText = text.split('').map((char, index) => 
          index === randomIndex ? randomChar : char
        ).join('');
        setGlitchText(newText);
        
        setTimeout(() => setGlitchText(text), 100);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className={`${className} relative`}>
      {glitchText}
      <style jsx>{`
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          10% { transform: translate(-2px, -1px); }
          20% { transform: translate(2px, 1px); }
          30% { transform: translate(-1px, 2px); }
          40% { transform: translate(1px, -2px); }
          50% { transform: translate(-2px, -1px); }
          60% { transform: translate(2px, 1px); }
          70% { transform: translate(-1px, 2px); }
          80% { transform: translate(-2px, -1px); }
          90% { transform: translate(1px, 2px); }
        }
        span {
          animation: glitch 2s infinite;
        }
      `}</style>
    </span>
  );
}