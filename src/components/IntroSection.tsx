import React from 'react'
import { motion } from 'framer-motion'

export function IntroSection() {
  return (
    <section id="discover" className="py-24 md:py-36 bg-[var(--ivory)] px-8 md:px-24 border-b border-[var(--almost-black)]/10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* LEFT COLUMN: Headline */}
        <div className="md:col-span-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[52px] md:text-[70px] leading-[0.95] font-serif uppercase"
          >
            Above ground, <br />
            everything looks <br />
            ordinary.
          </motion.h2>
        </div>

        {/* RIGHT COLUMN: Paragraph & Numerical Statements */}
        <div className="md:col-span-6 space-y-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[17px] md:text-[19px] leading-[1.8] text-[var(--almost-black)] font-sans opacity-90"
          >
            But beneath every road, building and public square lies a network of systems
            working together every second. Some carry resources. Some carry information.
            Some keep the city moving. Almost none are ever seen.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-6 border-t border-[var(--almost-black)]/20">
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">24/7</div>
              <div className="text-[12px] uppercase tracking-wider text-[var(--muted-grey)]">
                Systems in constant operation
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">MILLIONS</div>
              <div className="text-[12px] uppercase tracking-wider text-[var(--muted-grey)]">
                Interconnected components
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl md:text-4xl text-[var(--electric-blue)] mb-2">INVISIBLE</div>
              <div className="text-[12px] uppercase tracking-wider text-[var(--muted-grey)]">
                Until something fails
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
