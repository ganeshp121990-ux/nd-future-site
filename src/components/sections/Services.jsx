"use client";
import { motion } from "framer-motion";

const serviceCategories = [
  {
    group: "Core Advisory",
    items: [
      {
        title: "Statutory Reporting",
        desc: "End-to-end governance and financial reporting for UK entities operating under FRS 102 and IFRS standards.",
      },
      {
        title: "Strategic Directorship",
        desc: "High-level advisory and financial oversight for scaling enterprises requiring board-level clarity.",
      },
    ],
  },
  {
    group: "Tax & Structuring",
    items: [
      {
        title: "Corporation Tax",
        desc: "Sophisticated planning and optimisation strategies designed to mitigate domestic and cross-border liabilities.",
      },
      {
        title: "International Mandates",
        desc: "Structuring advisory for global firms and founders navigating the UK’s regulatory and tax landscape.",
      },
    ],
  },
  {
    group: "Specialist Support",
    items: [
      {
        title: "VAT & Indirect Tax",
        desc: "Managing complex domestic and international transactions with absolute regulatory precision.",
      },
      {
        title: "Incentive Relief",
        desc: "Identification and securement of UK innovation incentives including R&D and capital allowances.",
      },
    ],
  },
];

export default function Services() {
  return (
    <section
  id="services"
  className="
  bg-[#020202] text-white
  pt-20 pb-16
  md:pt-28 md:pb-24
  px-6 md:px-10
  overflow-hidden
"
>
      <div className="max-w-7xl mx-auto">
        
        {/* INSTITUTIONAL HEADER */}
        <div className="max-w-3xl mb-24 md:mb-32">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="w-12 h-px bg-[#C6A96B]/60 mb-10" 
          />
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter leading-tight mb-8">
            Advisory for UK-regulated entities <br />
            <span className="text-white/30 italic font-light">and international groups.</span>
          </h2>
          <p className="text-gray-500 text-lg font-light leading-relaxed max-w-xl">
            We provide the technical precision and strategic oversight required to manage 
            financial complexity across jurisdictions.
          </p>
        </div>

        {/* EDITORIAL GRID - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-16 gap-y-20">
          {serviceCategories.map((category, idx) => (
            <div key={idx} className="space-y-16">
              {/* Category Header */}
              <p className="text-[10px] tracking-[0.4em] text-[#C6A96B] uppercase font-bold border-b border-white/5 pb-4">
                {category.group}
              </p>

              {/* Service Items */}
              {category.items.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: i * 1.4 }}
                  className="group cursor-default"
                >
                  <h3 className="text-xl font-medium mb-4 group-hover:text-[#C6A96B] transition-colors duration-500">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[15px] md:text-base font-light leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-6 w-0 group-hover:w-8 h-px bg-[#C6A96B]/40 transition-all duration-700" />
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* INSTITUTIONAL FOOTER STRIP */}
        <div className="mt-32 md:mt-48 border-t border-white/5 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-6">
            <p className="text-[10px] tracking-[0.3em] text-white/20 uppercase font-bold">
              Practice Area Overview
            </p>
            <p className="text-gray-500 font-light text-sm italic max-w-lg md:text-right">
              Advising UK-regulated entities and international groups operating across 
              complex tax jurisdictions with absolute discretion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}