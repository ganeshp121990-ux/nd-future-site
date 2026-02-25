"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";


export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12"
    >
      {/* --- CINEMATIC ATMOSPHERE --- */}
      {/* Deep Background */}
      <div className="absolute inset-0 bg-rich-black z-0" />

      {/* Volumetric Gold Spotlight (Deepened) */}
      <div className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gold/5 blur-[140px] rounded-full pointer-events-none opacity-60" />
      {/* Secondary Inner Core for Depth */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 blur-[100px] rounded-full pointer-events-none opacity-40" />

      {/* Architectural Lines (Vertical Asymmetry) */}
      <div className="absolute top-0 bottom-0 left-[10%] w-[1px] bg-white/5 z-0 hidden lg:block">
        {/* Asymmetric Detail: Geometric Marker */}
        <div className="absolute top-[33%] left-[-1px] w-[3px] h-[32px] bg-white/10" />
      </div>
      <div className="absolute top-0 bottom-0 right-[10%] w-[1px] bg-white/5 z-0 hidden lg:block" />


      {/* Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("/noise.png")' }}></div>

      {/* --- CONTENT --- */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl w-full mx-auto text-center flex flex-col items-center"
      >
        {/* TRUST SIGNAL - Clean Editorial Style */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="mb-10"
        >
          <span className="text-[11px] tracking-[0.3em] font-sans text-white/40 uppercase">
            Est. 2024 — London
          </span>
        </motion.div>

        {/* HEADLINE - Iconic Typography */}
        <div className="overflow-hidden mb-12 relative">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="font-heading text-5xl md:text-7xl lg:text-[7rem] leading-[0.95] text-white tracking-tighter"
          >
            The Architecture <br className="hidden md:block" />
            <span className="font-serif italic text-white font-light tracking-normal pr-9">of</span>
            <span className="text-[#E7D3A3]/80 italic">Wealth</span>
          </motion.h1>
        </div>

        {/* SUBLINE - Precise & Calm */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
          className="font-sans text-sm md:text-lg text-silver/80 max-w-xl leading-relaxed tracking-wide font-light"
        >
          Precision global accounting for international founders.
          <span className="block mt-1 text-silver/60">Strategic clarity in a complex world.</span>
        </motion.p>

        {/* CTA BUTTONS - Decisive & Elite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 1 }}
          className="mt-16 flex flex-col md:flex-row gap-10 items-center bg-white/[0.02] backdrop-blur-[0.05px] p-2 pr-6 rounded-full border border-white/5"
        >
          {/* Primary Action - "Decisive" Solid Line */}
          <motion.button
            onClick={() => {
              const section = document.getElementById("contact");
              if (section) {
                section.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative px-8 py-3 bg-transparent overflow-hidden cursor-pointer"
          >
            <span className="relative font-sans text-[11px] tracking-[0.2em] uppercase text-white group-hover:text-gold transition-colors duration-300">
              Book Consultation
            </span>

            <div className="absolute bottom-2 left-8 right-8 h-[1px] bg-white/20 group-hover:bg-gold group-hover:scale-x-110 transition-all duration-500 ease-out origin-left" />
          </motion.button>


          {/* Secondary Link - Subtle */}
          <motion.button
            onClick={() => {
              const section = document.getElementById("services");
              if (section) {
                section.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="text-[11px] tracking-[0.2em] uppercase text-silver/60 hover:text-white transition-colors duration-500"
          >
            Explore Services
          </motion.button>

        </motion.div>
      </motion.div>

      {/* SCROLL INDICATOR - Minimal Vertical Line */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "3rem" }}
        transition={{ delay: 1.8, duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-t from-white/30 to-transparent z-20"
      />
    </section>
  );
}
