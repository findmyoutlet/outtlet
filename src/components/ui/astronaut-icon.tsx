import React from 'react';

interface AstronautIconProps {
  className?: string;
  size?: number;
}

export const AstronautIcon: React.FC<AstronautIconProps> = ({ 
  className = "", 
  size = 24 
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Astronaut Helmet */}
      <circle
        cx="12"
        cy="10"
        r="6"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
      
      {/* Visor */}
      <ellipse
        cx="12"
        cy="10"
        rx="4"
        ry="3"
        fill="#99f0ff"
        opacity="0.7"
      />
      
      {/* Body */}
      <rect
        x="10"
        y="16"
        width="4"
        height="6"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
      
      {/* Arms */}
      <rect
        x="7"
        y="17"
        width="2"
        height="4"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
      <rect
        x="15"
        y="17"
        width="2"
        height="4"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
      
      {/* Legs */}
      <rect
        x="10"
        y="22"
        width="1.5"
        height="2"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
      <rect
        x="12.5"
        y="22"
        width="1.5"
        height="2"
        fill="#f0cdff"
        stroke="#8eb2cf"
        strokeWidth="1"
      />
    </svg>
  );
};

