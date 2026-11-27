import React from 'react'

export function HeroIllustration() {
  return (
    <svg viewBox="0 0 600 800" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="soil-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#80634C" strokeWidth="0.5" opacity="0.3" />
        </pattern>
      </defs>
      {/* Background paper texture feel */}
      <rect x="0" y="0" width="600" height="800" fill="#F1EDE2" />

      {/* Buildings Above */}
      <rect x="150" y="100" width="100" height="200" fill="none" stroke="#08090C" strokeWidth="2" />
      <rect x="350" y="150" width="120" height="150" fill="none" stroke="#08090C" strokeWidth="2" />
      <path d="M150 100 L200 50 L250 100 Z" fill="none" stroke="#08090C" strokeWidth="2" />

      {/* Ground Line */}
      <line x1="0" y1="300" x2="600" y2="300" stroke="#08090C" strokeWidth="3" />

      {/* Soil Layers */}
      <rect x="0" y="303" width="600" height="500" fill="url(#soil-hatch)" />

      {/* Infrastructure: Pipes/Cables/Tunnels */}
      <path d="M0 350 Q 150 350, 300 400 T 600 450" fill="none" stroke="#1035B9" strokeWidth="4" />
      <circle cx="200" cy="400" r="15" fill="none" stroke="#1035B9" strokeWidth="3" />
      <path d="M0 550 H600" fill="none" stroke="#1035B9" strokeWidth="6" />
      <rect x="100" y="600" width="400" height="80" fill="none" stroke="#1035B9" strokeWidth="3" />
      <text x="50" y="650" fill="#1035B9" fontSize="12" className="font-sans uppercase">Metro Tunnel</text>

      {/* Detailed Engraving Hatching */}
      <line x1="20" y1="320" x2="40" y2="340" stroke="#1035B9" strokeWidth="0.5" />
      <line x1="50" y1="330" x2="70" y2="350" stroke="#1035B9" strokeWidth="0.5" />
    </svg>
  )
}
