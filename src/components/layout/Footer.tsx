import React from "react";
import { Github, Gitlab, Linkedin, Newspaper } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-slate-800/80 py-6 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,34%)_minmax(0,38%)_minmax(0,28%)] lg:gap-4">
          
          {/* Left Brand */}
          <div className="flex min-w-0 flex-col items-center gap-3 text-center sm:flex-row sm:text-left lg:justify-self-start">
            <div className="w-10 h-10 rounded-lg bg-navy-900 border border-slate-800 flex items-center justify-center font-mono font-bold text-emerald-400 shrink-0">
              AH
            </div>
            <div className="min-w-0">
              <div className="font-bold text-white text-[17px]">Arfat Hossain</div>
              <div className="text-sm text-slate-300 font-medium whitespace-normal xl:whitespace-nowrap">
                Senior Software Engineer · Full Stack Developer
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-semibold text-slate-300 lg:justify-self-center">
            <a
              href="https://www.linkedin.com/in/arfat-hossain-de/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Linkedin className="w-4 h-4 text-emerald-400" /> LinkedIn
            </a>
            <a
              href="https://github.com/arafatruetbd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Github className="w-4 h-4 text-emerald-400" /> GitHub
            </a>
            <a
              href="https://gitlab.com/arafat.ruet.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Gitlab className="w-4 h-4 text-orange-400" /> GitLab
            </a>
            <a
              href="https://dev.to/arafatruetbd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Newspaper className="w-4 h-4 text-emerald-400" /> DEV
            </a>
            <a
              href="https://www.researchgate.net/profile/Arfat-Hossain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-navy-950"
            >
              <span className="text-blue-400 font-bold">R<sup>G</sup></span> ResearchGate
            </a>
          </div>

          {/* Right Subtext */}
          <div className="text-center lg:text-right text-[13px] text-slate-300 leading-snug lg:justify-self-end">
            <div>Real projects. Evidence-backed experience. Measurable delivery.</div>
            <div className="mt-0.5 text-xs text-slate-300">© {new Date().getFullYear()} Arfat Hossain</div>
          </div>

        </div>
      </div>
    </footer>
  );
}
