import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function OutletLogo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg`}>
        <span className="text-white font-bold text-sm">F</span>
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold text-primary ${textSizes[size]} leading-tight`}>
            Find My
          </span>
          <span className={`font-bold text-primary ${textSizes[size]} leading-tight`}>
            Outlet
          </span>
        </div>
      )}
    </div>
  );
}

export function MyOutletLogo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  // Astronaut SVG component matching the logo design
  const AstronautIcon = ({ className }: { className: string }) => (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Astronaut body */}
      <ellipse cx="50" cy="65" rx="18" ry="25" fill="#A78BFA" />
      
      {/* Astronaut helmet */}
      <circle cx="50" cy="45" r="20" fill="#A78BFA" stroke="#8B5CF6" strokeWidth="2" />
      
      {/* Helmet visor */}
      <ellipse cx="50" cy="45" rx="15" ry="12" fill="#1F2937" />
      
      {/* Helmet reflection */}
      <ellipse cx="45" cy="40" rx="3" ry="2" fill="#E5E7EB" opacity="0.6" />
      
      {/* Arms */}
      <ellipse cx="30" cy="60" rx="8" ry="15" fill="#A78BFA" transform="rotate(-20 30 60)" />
      <ellipse cx="70" cy="60" rx="8" ry="15" fill="#A78BFA" transform="rotate(20 70 60)" />
      
      {/* Legs */}
      <ellipse cx="42" cy="85" rx="6" ry="12" fill="#A78BFA" transform="rotate(-10 42 85)" />
      <ellipse cx="58" cy="85" rx="6" ry="12" fill="#A78BFA" transform="rotate(10 58 85)" />
      
      {/* Chest patch */}
      <rect x="45" y="55" width="10" height="8" fill="#8B5CF6" rx="2" />
      
      {/* Suit details */}
      <line x1="50" y1="50" x2="50" y2="80" stroke="#8B5CF6" strokeWidth="1" />
      <line x1="40" y1="60" x2="60" y2="60" stroke="#8B5CF6" strokeWidth="1" />
    </svg>
  );

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center`}>
        <AstronautIcon className="w-full h-full" />
      </div>
      {showText && (
        <span className={`font-bold text-black uppercase tracking-wide ${textSizes[size]}`}>
          MYOUTLET
        </span>
      )}
    </div>
  );
}

