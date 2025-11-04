import React from 'react';

const Logo = ({ className = "w-48 h-48" }) => {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gold gradient background */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#B8860B', stopOpacity: 1 }} />
        </linearGradient>
        
        {/* Gold shimmer */}
        <linearGradient id="goldShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 0.3 }} />
        </linearGradient>
        
        {/* Peacock feather gradient */}
        <linearGradient id="featherGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#00695C', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#004D40', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* Background circle with gold gradient */}
      <circle cx="200" cy="200" r="195" fill="url(#goldGradient)" />
      
      {/* Shimmer effect */}
      <ellipse cx="200" cy="200" rx="195" ry="195" fill="url(#goldShimmer)" opacity="0.6" />
      
      {/* Circular frame */}
      <circle cx="200" cy="200" r="180" fill="none" stroke="#FFD700" strokeWidth="2" />
      <circle cx="200" cy="200" r="175" fill="none" stroke="#FFA500" strokeWidth="1" />
      
      {/* Left Peacock Feather */}
      <g transform="translate(80, 120)">
        <path
          d="M 0 0 Q -20 -30 0 -60 Q 20 -30 0 0"
          fill="url(#featherGradient)"
          stroke="#00695C"
          strokeWidth="1"
        />
        {/* Feather barbs */}
        {[...Array(15)].map((_, i) => {
          const y = -5 - i * 3.5;
          const width = 2 + Math.abs(y) * 0.1;
          return (
            <line
              key={`left-barb-${i}`}
              x1={-width}
              y1={y}
              x2={width}
              y2={y}
              stroke="#004D40"
              strokeWidth="0.5"
            />
          );
        })}
        {/* Peacock eye on left feather */}
        <circle cx="0" cy="-35" r="8" fill="#1A237E" />
        <circle cx="0" cy="-35" r="6" fill="#3F51B5" />
        <circle cx="0" cy="-35" r="4" fill="#4CAF50" />
        <circle cx="0" cy="-35" r="2" fill="#FF9800" />
      </g>
      
      {/* Right Peacock Feather */}
      <g transform="translate(320, 120) scale(-1, 1)">
        <path
          d="M 0 0 Q -20 -30 0 -60 Q 20 -30 0 0"
          fill="url(#featherGradient)"
          stroke="#00695C"
          strokeWidth="1"
        />
        {/* Feather barbs */}
        {[...Array(15)].map((_, i) => {
          const y = -5 - i * 3.5;
          const width = 2 + Math.abs(y) * 0.1;
          return (
            <line
              key={`right-barb-${i}`}
              x1={-width}
              y1={y}
              x2={width}
              y2={y}
              stroke="#004D40"
              strokeWidth="0.5"
            />
          );
        })}
        {/* Peacock eye on right feather */}
        <circle cx="0" cy="-35" r="8" fill="#1A237E" />
        <circle cx="0" cy="-35" r="6" fill="#3F51B5" />
        <circle cx="0" cy="-35" r="4" fill="#4CAF50" />
        <circle cx="0" cy="-35" r="2" fill="#FF9800" />
      </g>
      
      {/* Light flares */}
      <circle cx="100" cy="100" r="30" fill="#FFD700" opacity="0.3" />
      <circle cx="300" cy="300" r="25" fill="#FFA500" opacity="0.3" />
      
      {/* Digimart Text */}
      <text
        x="200"
        y="240"
        fontSize="36"
        fontFamily="serif"
        fill="white"
        textAnchor="middle"
        fontWeight="bold"
        letterSpacing="2"
      >
        Digimart
      </text>
      
      {/* Quality Matters Tagline */}
      <text
        x="200"
        y="270"
        fontSize="14"
        fontFamily="sans-serif"
        fill="white"
        textAnchor="middle"
        letterSpacing="1"
      >
        Quality Matters!
      </text>
    </svg>
  );
};

export default Logo;

