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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 border-t border-[var(--almost-black)]/20 mb-10"
          >
            <div className="flex flex-col">
              <div className="font-serif text-[clamp(28px,2.6vw,40px)] leading-[1.1] text-[var(--electric-blue)] whitespace-normal max-w-full mb-3">
                4B tonnes
              </div>
              <div className="text-[16px] font-medium leading-[1.5] text-[var(--almost-black)] font-sans min-h-[4.5em] max-w-[24ch] mt-6">
                City waste produced per year by 2050, if nothing changes.
              </div>
              <div className="text-[13px] font-normal text-[var(--almost-black)]/75 font-sans mt-4">
                World Bank, What a Waste 3.0
              </div>
            </div>
            <div className="flex flex-col">
              <div className="font-serif text-[clamp(28px,2.6vw,40px)] leading-[1.1] text-[var(--electric-blue)] whitespace-normal max-w-full mb-3">
                One third
              </div>
              <div className="text-[16px] font-medium leading-[1.5] text-[var(--almost-black)] font-sans min-h-[4.5em] max-w-[24ch] mt-6">
                Of mobile broadband is now 5G, about 3 billion lines.
              </div>
              <div className="text-[13px] font-normal text-[var(--almost-black)]/75 font-sans mt-4">
                ITU, Facts and Figures 2025
              </div>
            </div>
            <div className="flex flex-col">
              <div className="font-serif text-[clamp(28px,2.6vw,40px)] leading-[1.1] text-[var(--electric-blue)] whitespace-normal max-w-full mb-3">
                2B+
              </div>
              <div className="text-[16px] font-medium leading-[1.5] text-[var(--almost-black)] font-sans min-h-[4.5em] max-w-[24ch] mt-6">
                People in cities expected to face extra heat by 2040.
              </div>
              <div className="text-[13px] font-normal text-[var(--almost-black)]/75 font-sans mt-4">
                UN-Habitat
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
