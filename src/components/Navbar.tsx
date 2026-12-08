import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'

interface NavbarProps {
  onDescend?: () => void
}

export function Navbar({ onDescend }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Discover', href: '#discover' },
    { name: 'The Layers', href: '#layers' },
    { name: 'The Connections', href: '#connections' },
    { name: 'The Archive', href: '#archive' },
    { name: 'All Plates', href: '#gallery' },
  ]

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-[var(--ivory)] border-b border-[var(--almost-black)]/10 flex items-center justify-between px-8 md:px-16 transition-all duration-300 ${
          isScrolled ? 'h-[68px]' : 'h-[84px]'
        }`}
      >
        {/* LEFT: Logo with 3 stacked underground layers icon */}
        <div className="flex items-center space-x-3 cursor-pointer w-[150px]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="4" width="24" height="5" rx="1" stroke="var(--almost-black)" strokeWidth="2" fill="none" />
            <rect x="2" y="11" width="24" height="5" rx="1" stroke="var(--electric-blue)" strokeWidth="2" fill="var(--electric-blue)" fillOpacity="0.2" />
            <rect x="2" y="18" width="24" height="5" rx="1" stroke="var(--almost-black)" strokeWidth="2" fill="none" />
          </svg>
          <span className="font-sans font-bold text-lg tracking-widest text-[var(--almost-black)] uppercase">
            UNDERCITY
          </span>
        </div>

        {/* CENTER: Navigation Links with underline hover effect */}
        <nav className="hidden md:flex items-center space-x-10 text-[14px] font-medium tracking-wide text-[var(--almost-black)]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative py-1 group hover:text-[var(--electric-blue)] transition-colors"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--electric-blue)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* RIGHT: City selector, Dark mode toggle & Enter button */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
          <div className="hidden lg:flex items-center space-x-2 text-[12px] tracking-wider uppercase text-[var(--muted-grey)]">
            <span>City:</span>
            <span className="font-bold text-[var(--almost-black)]">NOVA CITY</span>
          </div>

          <ThemeToggle />

          <button
            onClick={onDescend}
            className="bg-[var(--almost-black)] text-[var(--ivory)] px-6 py-3 text-[13px] font-medium uppercase tracking-wider flex items-center space-x-2 hover:bg-[var(--electric-blue)] transition-colors rounded-none"
          >
            <span>ENTER THE UNDERCITY</span>
            <span>→</span>
          </button>
        </div>

        {/* Mobile Controls: Theme Toggle & Hamburger Button */}
        <div className="md:hidden flex items-center space-x-3">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
            aria-label="Open Menu"
          >
            <span className="w-6 h-0.5 bg-[var(--almost-black)]"></span>
            <span className="w-6 h-0.5 bg-[var(--almost-black)]"></span>
            <span className="w-6 h-0.5 bg-[var(--almost-black)]"></span>
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[var(--almost-black)] text-[var(--paper-white)] flex flex-col justify-between p-8 md:hidden"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="4" width="24" height="5" rx="1" stroke="var(--paper-white)" strokeWidth="2" fill="none" />
                  <rect x="2" y="11" width="24" height="5" rx="1" stroke="var(--water-blue)" strokeWidth="2" fill="var(--water-blue)" fillOpacity="0.3" />
                  <rect x="2" y="18" width="24" height="5" rx="1" stroke="var(--paper-white)" strokeWidth="2" fill="none" />
                </svg>
                <span className="font-sans font-bold text-lg tracking-widest uppercase">UNDERCITY</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-mono uppercase tracking-wider text-[var(--paper-white)] p-2 hover:text-[var(--water-blue)]"
              >
                [CLOSE]
              </button>
            </div>

            <div className="flex flex-col space-y-6 my-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-5xl tracking-wide hover:text-[var(--water-blue)] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-8 border-t border-[var(--paper-white)]/20 flex justify-between items-center text-xs uppercase tracking-widest text-[var(--muted-grey)]">
              <span>NOVA CITY</span>
              <ThemeToggle variant="overlay" />
              <span>EST. 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
