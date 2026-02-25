"use client";
import { motion } from "framer-motion";

export default function Global() {
  return (
    <section
      id="global"
      className="
      bg-[#020202] text-white relative overflow-hidden
      pt-20 pb-24
      md:pt-28 md:pb-32
      "
    >
      {/* LIGHT ATMOSPHERE — subtle, not oversized */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[720px] h-[420px] -translate-x-1/2 -translate-y-1/2 bg-[#C6A96B]/6 blur-[140px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-[320px] h-[320px] -translate-x-1/2 -translate-y-1/2 bg-[#C6A96B]/10 blur-[110px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 text-center">
        
        {/* LABEL */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.45em] text-[#C6A96B] uppercase font-semibold mb-10"
        >
          Global Desk
        </motion.p>

        {/* HEADLINE */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[1.1] mb-10 max-w-4xl mx-auto"
        >
          Supporting Global Business. <br />
          <span className="text-white/50 font-light">
            Expanding into the UK.
          </span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-gray-300 max-w-xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-20 md:mb-24"
        >
          We provide the structural precision and financial clarity required for
          international enterprises establishing a definitive British presence.
        </motion.p>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden">
          
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative p-8 md:p-10 bg-[#050505] hover:bg-[#080808] transition-all duration-500"
          >
            <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-3 transition-colors group-hover:text-[#C6A96B]">
              Market Entry
            </p>
            <h3 className="text-lg md:text-xl font-medium tracking-tight text-white/90">
              UK Company Setup <br /> & Structure
            </h3>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="group relative p-8 md:p-10 bg-[#050505] hover:bg-[#080808] transition-all duration-500"
          >
            <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-3 transition-colors group-hover:text-[#C6A96B]">
              Tax Strategy
            </p>
            <h3 className="text-lg md:text-xl font-medium tracking-tight text-white/90">
              Cross-Border <br /> Tax Planning
            </h3>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="group relative p-8 md:p-10 bg-[#050505] hover:bg-[#080808] transition-all duration-500"
          >
            <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-3 transition-colors group-hover:text-[#C6A96B]">
              Compliance
            </p>
            <h3 className="text-lg md:text-xl font-medium tracking-tight text-white/90">
              Ongoing Reporting <br /> & Advisory
            </h3>
          </motion.div>

        </div>
      </div>
    </section>
  );
}