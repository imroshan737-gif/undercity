import React from 'react'
import { motion } from 'framer-motion'

export function IntroSection() {
  return (
    <section id="discover" className="py-20 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Headline */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[52px] md:text-[70px] leading-[0.95] font-serif uppercase text-[var(--almost-black)]"
          >
            Above ground, <br />
            everything looks <br />
            ordinary.
          </motion.h2>
        </div>

        {/* Paragraph & Numerical Statements */}
        <div className="space-y-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[17px] md:text-[19px] leading-[1.8] text-[var(--almost-black)] font-sans opacity-90"
          >
            The 2100 city runs on hidden systems: water, power, transport, data and waste. Most people never see them. I built a site to show them.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-6 border-t border-[var(--almost-black)]/20">
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">24/7</div>
              <div className="text-[13px] uppercase tracking-wider text-[var(--almost-black)] font-medium">
                Systems in constant operation
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">MILLIONS</div>
              <div className="text-[13px] uppercase tracking-wider text-[var(--almost-black)] font-medium">
                Interconnected components
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">INVISIBLE</div>
              <div className="text-[13px] uppercase tracking-wider text-[var(--almost-black)] font-medium">
                Until something fails
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
