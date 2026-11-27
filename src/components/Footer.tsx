import React from 'react'

export function Footer() {
  return (
    <footer className="bg-[var(--almost-black)] text-[var(--paper-white)] py-16 px-8 md:px-24">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[var(--paper-white)]/10">
        {/* LEFT */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-3">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="4" width="24" height="5" rx="1" stroke="var(--paper-white)" strokeWidth="2" fill="none" />
              <rect x="2" y="11" width="24" height="5" rx="1" stroke="var(--electric-blue)" strokeWidth="2" fill="var(--electric-blue)" fillOpacity="0.5" />
              <rect x="2" y="18" width="24" height="5" rx="1" stroke="var(--paper-white)" strokeWidth="2" fill="none" />
            </svg>
            <span className="font-sans font-bold text-lg tracking-widest uppercase">UNDERCITY</span>
          </div>
          <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--muted-grey)]">
            THE CITY BENEATH THE CITY.
          </p>
        </div>

        {/* CENTRE */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)] mb-4">EXPLORE</h4>
          <ul className="space-y-2 text-sm font-sans">
            <li><a href="#discover" className="hover:text-[var(--electric-blue)] transition-colors">Discover</a></li>
            <li><a href="#layers" className="hover:text-[var(--electric-blue)] transition-colors">The Layers</a></li>
            <li><a href="#connections" className="hover:text-[var(--electric-blue)] transition-colors">The Connections</a></li>
            <li><a href="#archive" className="hover:text-[var(--electric-blue)] transition-colors">The Archive</a></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted-grey)] mb-4">PROJECT</h4>
          <ul className="space-y-2 text-sm font-sans">
            <li><a href="#discover" className="hover:text-[var(--electric-blue)] transition-colors">About the Project</a></li>
            <li><a href="#atlas" className="hover:text-[var(--electric-blue)] transition-colors">Interactive Atlas</a></li>
            <li><a href="#connections" className="hover:text-[var(--electric-blue)] transition-colors">Methodology</a></li>
            <li><a href="#archive" className="hover:text-[var(--electric-blue)] transition-colors">Credits</a></li>
          </ul>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="container mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] uppercase tracking-widest text-[var(--muted-grey)] space-y-4 sm:space-y-0">
        <div>AN INTERACTIVE EXPLORATION OF URBAN INFRASTRUCTURE.</div>
        <div>© 2026 UNDERCITY</div>
      </div>
    </footer>
  )
}
