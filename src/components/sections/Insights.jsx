"use client";
import { motion } from "framer-motion";

export default function Insights() {
  const posts = [
    {
      title: "The 2026 Fiscal Outlook: Structural Implications for UK Private Entities",
      category: "Technical Briefing",
      date: "February 2026"
    },
    {
      title: "Directorial Oversight: Mitigating Corporation Tax in High-Growth Environments",
      category: "Strategic Advisory",
      date: "January 2026"
    },
    {
      title: "Regulatory Resilience: Navigating the HMRC Compliance Landscape",
      category: "Governance",
      date: "December 2025"
    }
  ];

  return (
    <section id="insights" className="relative py-32 md:py-48 bg-[#020202] text-white overflow-hidden border-t border-white/5">
      
      <div className="relative max-w-7xl mx-auto px-8">

        {/* HEADER */}
        <div className="max-w-3xl mb-24">
          <p className="text-[10px] tracking-[0.4em] text-[#C6A96B] uppercase font-bold mb-8">
            The Journal
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.1]">
            Intelligence for <br />
            <span className="text-white/30 italic font-light">the Strategic Director.</span>
          </h2>
        </div>

        {/* THE BRIEFING GRID */}
        <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {posts.map((post, i) => (
            <div
              key={i}
              className="group bg-[#020202] p-10 md:p-12 flex flex-col justify-between min-h-[400px]"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.2em] text-[#C6A96B] uppercase font-bold">
                    {post.category}
                  </span>
                  <span className="text-[10px] tracking-widest text-white/20 uppercase">
                    {post.date}
                  </span>
                </div>
                <h3 className="text-2xl font-light leading-snug">
                  {post.title}
                </h3>
              </div>

              {/* ALTERNATIVE: Request Button instead of Link */}
              <div className="pt-12">
                <button 
                  onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})}
                  className="inline-flex items-center space-x-4 group/link"
                >
                  <span className="text-[11px] tracking-[0.3em] uppercase font-bold text-white/40 group-hover/link:text-[#C6A96B] transition-colors duration-500">
                    Request Briefing
                  </span>
                  <div className="w-6 h-px bg-white/10 group-hover/link:w-12 group-hover/link:bg-[#C6A96B] transition-all duration-700" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ARCHIVE FOOTER: Changed to Newsletter focus */}
        <div className="mt-20 flex flex-col items-center text-center space-y-8">
          <p className="text-gray-500 text-sm font-light max-w-xs">
            Our full archive is currently restricted to active clients. Subscribe for monthly regulatory updates.
          </p>
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})}
            className="group relative px-12 py-5 border border-white/10 text-[11px] tracking-[0.4em] uppercase font-bold overflow-hidden transition-all duration-700 hover:border-white"
          >
            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              Join The Mandate
            </span>
          </button>
        </div>

      </div>
    </section>
  );
}