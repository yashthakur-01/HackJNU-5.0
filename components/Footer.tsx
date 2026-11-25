"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#060403] border-t border-amber-500/20 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-20">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-28 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        {/* Branding */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-dune tracking-[0.22em] text-lg sm:text-xl font-bold text-white">
              HACKJNU <span className="text-amber-500 font-sans">5.0</span>
            </span>
          </div>
          <p className="text-xs text-[#a88a70] font-['Rajdhani',sans-serif] tracking-wider max-w-md">
            Organized with passion by the School of Engineering, Jawaharlal Nehru University.
            Arrakis desert edition.
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6 text-xs uppercase tracking-[0.2em] font-['Rajdhani',sans-serif] text-[#d4a373]">
          <a
            href="https://hackjnu40.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors"
          >
            4.0 Reference
          </a>
          <span>•</span>
          <a
            href="https://discord.gg/tpESQ4z6"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors"
          >
            Discord
          </a>
          <span>•</span>
          <a
            href="https://www.linkedin.com/company/hackjnu-4-0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>

        {/* Ascend Button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full dune-btn-outline text-xs uppercase tracking-widest text-[#d4a373] hover:text-amber-300 cursor-pointer"
        >
          <span>Ascend</span>
          <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
        </button>
      </div>

      <div className="mt-12 text-center text-[11px] text-[#785d47] font-['Rajdhani',sans-serif] tracking-widest border-t border-amber-950/40 pt-6">
        © 2026 HackJNU 5.0 • Designed for Builders • Arrakis Desert Theme
      </div>
    </footer>
  );
}
