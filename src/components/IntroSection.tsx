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
            a city looks <br />
            simple.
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
            Under the roads runs water, power, transport, data and waste. Each one only works when the others do.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
