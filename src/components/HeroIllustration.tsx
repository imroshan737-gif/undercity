import React from 'react'

export function HeroIllustration() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <img
        src="/src/assets/images/desktop/hero-city.webp"
        alt="Undercity Architectural Cross-Section"
        loading="lazy"
        width={1440}
        height={900}
        className="w-full h-full object-cover mix-blend-screen opacity-95 scale-105"
        style={{
          maskImage: 'linear-gradient(to left, black 80%, transparent 0%)',
          WebkitMaskImage: 'linear-gradient(to left, black 80%, transparent 0%)',
        }}
      />
    </div>
  )
}
