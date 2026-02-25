"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#020202] text-white py-32 md:py-48 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-20 items-start">
        
        {/* LEFT COLUMN: Editorial Narrative */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-6">
            <div className="w-12 h-px bg-[#C6A96B]/50" />
            <p className="text-[10px] tracking-[0.4em] text-[#C6A96B] uppercase font-bold">
              Institutional Profile
            </p>
          </div>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.1] max-w-2xl">
            Advisory defined by <br /> 
            <span className="text-white/30 italic font-light">restraint and precision.</span>
          </h2>

          <div className="max-w-xl space-y-8">
            <p className="text-xl font-light leading-relaxed text-gray-300">
              Nayan Dhinoja & Associates operates at the intersection of UK regulatory 
              rigour and global commercial ambition. We provide the structural 
              certainty required by founders and investors navigating the 
              complexities of the British landscape.
            </p>
            
            <p className="text-gray-500 font-light leading-relaxed">
              Based in London, our practice is built on the principles of a private office. 
              We do not scale for volume; we focus on high-stakes mandates where 
              compliance is not just a requirement, but a strategic asset.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Institutional Pillars */}
        <div className="lg:col-span-5 pt-12 lg:pt-32">
          <div className="border-t border-white/10">
            {[
              { label: "Governance", value: "UK Statutory Oversight" },
              { label: "Expertise", value: "Cross-Border Tax Strategy" },
              { label: "Network", value: "Mayfair & Global Desk" },
              { label: "Standard", value: "Chartered Precision" },
            ].map((pillar, idx) => (
              <div 
                key={idx} 
                className="group border-b border-white/10 py-8 flex justify-between items-baseline"
              >
                <span className="text-[10px] tracking-[0.3em] text-white/20 uppercase font-bold group-hover:text-[#C6A96B] transition-colors duration-500">
                  {pillar.label}
                </span>
                <span className="text-lg font-light tracking-tight text-white/80">
                  {pillar.value}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <p className="text-[10px] italic text-white/20 tracking-widest">
              * Regulated by the Association of Chartered Certified Accountants
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}