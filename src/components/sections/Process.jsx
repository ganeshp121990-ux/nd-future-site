"use client";
import { motion } from "framer-motion";

const phases = [
  {
    id: "01",
    label: "Intelligence",
    title: "Mandate Definition & Assessment",
    desc: "A partner-led review of corporate structures and jurisdictional residency. We identify immediate regulatory requirements and fiscal risk vectors.",
  },
  {
    id: "02",
    label: "Architecture",
    title: "Structural Strategy & UK Alignment",
    desc: "Designing a bespoke accounting framework under UK GAAP/IFRS. We architect a roadmap for cross-border efficiency and absolute compliance.",
  },
  {
    id: "03",
    label: "Execution",
    title: "Onboarding & Technical Integration",
    desc: "Seamless handling of statutory registrations and HMRC filings. We manage the technical complexity so the board maintains operational focus.",
  },
  {
    id: "04",
    label: "Stewardship",
    title: "Directorial Oversight & Advisory",
    desc: "Continuous monitoring and strategic reporting. We provide the financial intelligence required for high-stakes decision making.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-[#020202] text-white py-32 md:py-52 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* EDITORIAL HEADER */}
        <div className="max-w-4xl mb-32 md:mb-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="w-12 h-px bg-[#C6A96B]/50 mb-12"
          />
          <p className="text-[10px] tracking-[0.5em] text-[#C6A96B] uppercase font-bold mb-8">
            The Protocol
          </p>
          <h2 className="text-4xl md:text-7xl font-semibold tracking-tighter leading-[1.05] mb-10">
            A structured path to <br />
            <span className="text-white/20 italic font-light font-serif">financial sovereignty.</span>
          </h2>
          <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed max-w-xl">
            Our engagement model is defined by rigour. We provide a definitive
            roadmap for international entities establishing a British presence.
          </p>
        </div>

        {/* THE PROTOCOL LEDGER */}
        <div className="border-t border-white/10">
          {phases.map((phase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1 }}
              className="group relative border-b border-white/10 py-12 md:py-20 grid md:grid-cols-12 gap-8 items-start cursor-default"
            >
              {/* Metadata Column */}
              <div className="md:col-span-3 flex flex-col justify-between h-full">
                <span className="text-[#C6A96B] text-5xl font-extralight tracking-tighter opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                  {phase.id}
                </span>
                <span className="text-[10px] tracking-[0.3em] text-white/20 uppercase font-bold mt-4">
                  Phase: {phase.label}
                </span>
              </div>

              {/* Content Column */}
              <div className="md:col-span-9 max-w-2xl">
                <h3 className="text-2xl md:text-3xl font-light tracking-tight mb-6 group-hover:text-white transition-colors">
                  {phase.title}
                </h3>
                <p className="text-gray-500 text-base md:text-lg font-light leading-relaxed">
                  {phase.desc}
                </p>
              </div>

              {/* Hover Indicator: A very thin line that slides in from the left */}
              <div className="absolute bottom-[-1px] left-0 w-0 h-px bg-[#C6A96B] group-hover:w-full transition-all duration-1000 ease-out" />
            </motion.div>
          ))}
        </div>

        {/* REGULATORY AUTHENTICATION */}
        <div className="mt-24 flex flex-col md:flex-row justify-between items-start md:items-center py-10 border-b border-white/5 opacity-40">
          <p className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/40 mb-6 md:mb-0">
            Partner-Led Engagement Protocol
          </p>
          <div className="flex space-x-12 grayscale opacity-60">
            <span className="text-xs tracking-widest uppercase">UK GAAP</span>
            <span className="text-xs tracking-widest uppercase">IFRS</span>
            <span className="text-xs tracking-widest uppercase">ACCA Regulatory Oversight</span>
          </div>
        </div>
      </div>
    </section>
  );
}