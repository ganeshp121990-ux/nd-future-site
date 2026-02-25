"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1800));
    setSent(true);
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#020202] text-white py-24 md:py-44 px-6 md:px-8 overflow-hidden"
      style={{ WebkitFontSmoothing: 'antialiased' }} // High-end typography rendering for macOS/iOS
    >

      {/* Cinematic Depth: Distant ambient core */}
      <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-[#C6A96B]/[0.02] blur-[120px] md:blur-[200px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 md:gap-28 items-start">

        {/* SECTION: Editorial Narrative */}
        <div className="lg:col-span-5 space-y-12 md:space-y-16">
          <div className="space-y-6 md:space-y-10">
            <div className="w-12 md:w-16 h-px bg-[#C6A96B]/60" />

            <h2 className="text-4xl md:text-7xl font-semibold tracking-tighter leading-[1.1] md:leading-[1.05]">
              Private <br />
              <span className="text-white/40 font-light italic">Client Desk</span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-md">
              Our firm accepts a limited number of new UK and cross-border mandates
              each quarter. Please provide preliminary details to initiate a
              confidential engagement review.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10 md:gap-12">
            <div>
              <p className="text-[10px] tracking-[0.4em] text-[#C6A96B] uppercase font-bold mb-3 md:mb-4">
                Global Headquarters
              </p>
              <p className="text-white/80 font-light text-base md:text-lg">Mayfair, London W1</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.4em] text-[#C6A96B] uppercase font-bold mb-3 md:mb-4">
                Secure Correspondence
              </p>
              <p className="text-white/80 font-light text-base md:text-lg border-b border-white/10 pb-1 w-fit group cursor-pointer hover:border-[#C6A96B] transition-colors duration-500">
                advisory@nayandhinoja.com
              </p>
              <p className="text-white/20 text-[10px] mt-4 tracking-widest uppercase">
                Referral Protocol Enforced
              </p>
            </div>
          </div>
        </div>

        {/* SECTION: The Client Intake Instrument */}
        <div className="lg:col-span-7 w-full">
          <form
            onSubmit={handleSubmit}
            className="relative bg-white/[0.01] border border-white/5 p-8 md:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
          >
            {sent ? (
              <div className="py-20 md:py-24 text-center animate-in fade-in zoom-in duration-1000">
                <h3 className="text-2xl md:text-3xl font-light mb-6 tracking-tight">Transmission Received</h3>
                <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase max-w-xs mx-auto leading-loose">
                  A partner will review your requirements and respond within one business day.
                </p>
              </div>
            ) : (
              <div className="space-y-12 md:space-y-16">

                {/* Field Group 01: Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                  <div className="relative group space-y-2">
                    <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase font-bold group-focus-within:text-[#C6A96B] transition-colors">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Sterling, Alexander"
                      // iOS-specific: rounded-none and appearance-none to prevent Apple's default styling
                      className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 text-[17px] md:text-xl font-light placeholder:text-white/5 focus:outline-none focus:border-[#C6A96B] transition-all duration-700 rounded-none appearance-none"
                    />
                  </div>

                  <div className="relative group space-y-2">
                    <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase font-bold group-focus-within:text-[#C6A96B] transition-colors">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="office@structure.com"
                      className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 text-[17px] md:text-xl font-light placeholder:text-white/5 focus:outline-none focus:border-[#C6A96B] transition-all duration-700 rounded-none appearance-none"
                    />
                  </div>
                </div>

                {/* Field Group 02: Organization */}
                <div className="relative group space-y-2">
                  <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase font-bold group-focus-within:text-[#C6A96B] transition-colors">
                    Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Full Company or Entity Name"
                    className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 text-[17px] md:text-xl font-light placeholder:text-white/5 focus:outline-none focus:border-[#C6A96B] transition-all duration-700 rounded-none appearance-none"
                  />
                </div>

                {/* Field Group 03: Mandate Overview */}
                <div className="relative group space-y-4">
                  <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase font-bold group-focus-within:text-[#C6A96B] transition-colors">
                    Mandate Overview
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="3"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly outline your current structure and strategic objectives..."
                    className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 text-[17px] md:text-xl font-light placeholder:text-white/5 focus:outline-none focus:border-[#C6A96B] transition-all duration-700 resize-none leading-relaxed rounded-none appearance-none"
                  />
                </div>

                {/* Final Submission Button */}
                <button
                  type="submit"
                  disabled={loading}
                  // -webkit-tap-highlight-color prevents the gray box on iPhone click
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className="group relative w-full py-6 md:py-8 border border-white/10 bg-transparent text-[10px] md:text-[11px] tracking-[0.4em] md:tracking-[0.5em] uppercase font-bold overflow-hidden transition-all duration-700 hover:border-white rounded-none active:bg-white/[0.05]"
                >
                  <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10 group-hover:text-black transition-colors duration-300 px-4">
                    {loading ? "Establishing Connection..." : "Initiate Consultation"}
                  </span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}