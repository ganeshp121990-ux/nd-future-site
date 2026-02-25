import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] text-white pt-40 pb-12 overflow-hidden border-t border-white/[0.02]">
      {/* Subtle Ambient Light - Shifted to "Bone/Champagne" */}
      <div className="absolute -top-24 left-0 w-[500px] h-[500px] bg-[#C6A96B]/[0.02] blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-12 gap-y-20 md:gap-y-0 pb-32">

          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            {/* Reduced size, increased tracking = High-end prestige */}
            <h3 className="text-[13px] tracking-[0.6em] uppercase font-light mb-8 text-white/90">
              Nayan Dhinoja
            </h3>
            <p className="text-white/30 text-sm leading-[1.8] max-w-xs font-light tracking-wide italic">
              Chartered Accountants for the global innovator. <br />
              <span className="not-italic opacity-60">Strategic clarity. Absolute discretion.</span>
            </p>
          </div>

          {/* Navigation Matrix */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 md:pl-20">

            {/* Services */}
            <div className="flex flex-col space-y-8">
              <h4 className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-medium">
                Expertise
              </h4>
              <ul className="flex flex-col space-y-4">
                {['Private Tax', 'Corporate Advisory', 'Global Compliance'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13px] text-white/40 transition-colors duration-500 hover:text-white font-light tracking-wide">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Global Desk */}
            <div className="flex flex-col space-y-8">
              <h4 className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-medium">
                Presence
              </h4>
              <p className="text-[13px] text-white/40 leading-relaxed font-light tracking-wide">
                Mayfair, London <br />
                <span className="text-white/20 uppercase text-[10px] tracking-widest">Global Desk — GMT</span>
              </p>
            </div>

            {/* Direct Line */}
            <div className="flex flex-col space-y-8">
              <h4 className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-medium">
                Inquiries
              </h4>
              <a
                href="mailto:office@dhinoja.com"
                className="text-[13px] text-white/40 hover:text-white transition-all duration-700 font-light border-b border-white/5 pb-1 w-fit"
              >
                office@dhinoja.com
              </a>
            </div>

          </div>
        </div>

        {/* Legal Footer */}
        <div className="pt-12 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center">

          <Link href="/legal" className="hover:text-white/50 transition-colors">
            Legal
          </Link>

          <Link href="/privacy" className="hover:text-white/50 transition-colors">
            Privacy
          </Link>

          <Link href="/terms" className="hover:text-white/50 transition-colors">
            Terms
          </Link>


          <div className="text-[10px] tracking-[0.4em] text-white/40 uppercase mt-8 md:mt-0">
            © 2026 Nayan Dhinoja &bull; Built in London
          </div>

        </div>
      </div>
    </footer>
  );
}
