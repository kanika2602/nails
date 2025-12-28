
import React from 'react';

interface NailPreviewProps {
  color: string;
  shape: string;
  length: string;
  text?: string;
}

const NailPreview: React.FC<NailPreviewProps> = ({ color, shape, length, text }) => {
  // Simple representation of shapes as path modifiers
  const getPath = () => {
    switch (shape.toLowerCase()) {
      case 'almond':
        return "M 20 100 Q 20 40 50 10 Q 80 40 80 100 L 80 200 L 20 200 Z";
      case 'coffin':
        return "M 25 100 L 35 20 L 65 20 L 75 100 L 75 200 L 25 200 Z";
      case 'square':
        return "M 20 100 L 20 30 L 80 30 L 80 100 L 80 200 L 20 200 Z";
      case 'stiletto':
        return "M 20 100 Q 20 60 50 5 Q 80 60 80 100 L 80 200 L 20 200 Z";
      default:
        return "M 20 100 Q 20 40 50 10 Q 80 40 80 100 L 80 200 L 20 200 Z";
    }
  };

  const getScaleY = () => {
    switch (length.toLowerCase()) {
      case 'short': return 0.7;
      case 'medium': return 1.0;
      case 'long': return 1.3;
      case 'extra long': return 1.6;
      default: return 1.0;
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-64 flex items-end justify-center">
        {/* The Finger Tip shadow */}
        <div className="absolute bottom-0 w-32 h-40 bg-[#FADAD1] rounded-t-full shadow-inner"></div>
        
        {/* The Nail SVG */}
        <svg 
          viewBox="0 0 100 220" 
          className="w-24 drop-shadow-lg transition-all duration-500 origin-bottom"
          style={{ transform: `scaleY(${getScaleY()})` }}
        >
          <defs>
            <linearGradient id="nailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.9 }} />
              <stop offset="50%" style={{ stopColor: 'white', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: color, stopOpacity: 1 }} />
            </linearGradient>
            <filter id="shine">
               <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
            </filter>
          </defs>
          <path 
            d={getPath()} 
            fill={color}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="1"
          />
          {/* Subtle Shine */}
          <path 
            d={getPath()} 
            fill="url(#nailGrad)"
          />
          
          {/* Hand Painted Initials */}
          {text && (
            <text 
              x="50" 
              y="60" 
              textAnchor="middle" 
              fill="rgba(255,255,255,0.8)" 
              className="font-accent text-xl pointer-events-none"
              style={{ fontSize: '14px' }}
            >
              {text}
            </text>
          )}
        </svg>
      </div>
      <p className="mt-4 text-[10px] uppercase tracking-tighter text-slate-400 font-bold">Interactive Preview</p>
    </div>
  );
};

export default NailPreview;
