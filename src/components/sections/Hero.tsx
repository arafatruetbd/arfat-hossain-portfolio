import React from "react";
import {
  MapPin,
  Globe,
  ArrowRight,
  Mail,
  Linkedin,
  Github,
  Gitlab,
  Newspaper,
  Clock,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden bg-navy-950 bg-grid-pattern pb-6 pt-20 text-white opacity-95 lg:pb-6 lg:pt-20 xl:pb-12 xl:pt-28">
      {/* Background glow accents */}
      <div className="emerald-glow -top-20 -left-20 opacity-40" />
      <div className="emerald-glow bottom-0 right-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 min-w-0">
        {/* 5 / 7 Column Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-3 lg:space-y-3.5 xl:space-y-5">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 xl:px-3.5 xl:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs xl:text-sm font-medium">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              Available for Software Engineering Opportunities
            </div>

            {/* Headline with exact wrapping */}
            <h1 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[50px] 2xl:text-[60px] font-extrabold tracking-tight leading-[1.22] text-white">
              I build secure,<br className="hidden sm:inline" />{" "}
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                scalable digital products.
              </span>
            </h1>

            {/* Supporting Positioning */}
            <p className="text-slate-200 text-sm sm:text-base xl:text-lg leading-[1.55] xl:leading-[1.65] font-normal max-w-[55ch]">
              Full Stack Software Engineer building secure enterprise systems, cloud applications, and AI-powered products.
            </p>

            {/* Location & Availability tags */}
            <div className="flex flex-wrap items-center gap-3 xl:gap-3.5 text-xs xl:text-sm font-medium text-slate-200 pt-0.5 xl:pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                <span>Frankfurt am Main, Germany</span>
              </div>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                <span>Open to relocation</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 xl:gap-4 pt-1 xl:pt-2">
              <a
                href="#projects"
                className={buttonStyles({ size: "lg", className: "gap-2 group text-sm xl:text-base font-semibold py-2.5 xl:py-3" })}
              >
                Explore My Work{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className={buttonStyles({ variant: "secondary", size: "lg", className: "gap-2 text-sm xl:text-base font-semibold py-2.5 xl:py-3" })}
              >
                Contact Me <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Parallel Social Links Row (LinkedIn, GitHub, GitLab, Blog, ResearchGate) */}
            <div className="pt-2.5 xl:pt-4 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-x-3 xl:gap-x-4 gap-y-2 text-[12px] xl:text-[13px] font-semibold text-slate-200 sm:flex-nowrap">
                <a
                  href="https://www.linkedin.com/in/arfat-hossain-de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Linkedin className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/arafatruetbd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Github className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://gitlab.com/arafat.ruet.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Gitlab className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-orange-400" />
                  <span>GitLab</span>
                </a>
                <a
                  href="https://dev.to/arafatruetbd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Newspaper className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                  <span>Blog</span>
                </a>
                <a
                  href="https://www.researchgate.net/profile/Arfat-Hossain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-11 shrink-0 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <span className="font-extrabold text-blue-400 text-xs xl:text-sm">R<sup>G</sup></span>
                  <span>ResearchGate</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column (7 cols): Code Editor & Stack Cards Composition */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 xl:gap-3.5 items-center">
              
              {/* Code Window (8 cols on sm) */}
              <div className="sm:col-span-8 bg-navy-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
                {/* Header controls */}
                <div className="bg-navy-900 px-3 py-1.5 xl:px-4 xl:py-2 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="font-mono text-[11px] xl:text-xs text-slate-300 font-semibold">
                    InvoiceService.tsx
                  </span>
                  <div className="w-5" />
                </div>

                {/* Path bar */}
                <div className="bg-navy-950/80 px-3 py-0.5 xl:px-4 xl:py-1 border-b border-slate-800/60 font-mono text-[10px] xl:text-[11px] text-slate-400">
                  src / services / InvoiceService.tsx
                </div>

                {/* Code Content without visible horizontal scrollbar */}
                <pre className="p-2.5 xl:p-3 font-mono text-[10px] xl:text-[11px] leading-snug xl:leading-relaxed text-slate-200 overflow-hidden select-none">
                  <code>
                    <span className="text-purple-400">import</span> &#123; useQuery &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">&apos;@tanstack/react-query&apos;</span>;{'\n'}
                    <span className="text-purple-400">import</span> axios <span className="text-purple-400">from</span> <span className="text-emerald-300">&apos;axios&apos;</span>;{'\n\n'}
                    <span className="text-blue-400">type</span> <span className="text-yellow-300">Invoice</span> = &#123;{'\n'}
                    {'  '}id: <span className="text-blue-300">string</span>; amount: <span className="text-blue-300">number</span>;{'\n'}
                    {'  '}status: <span className="text-emerald-300">&apos;PAID&apos;</span> | <span className="text-yellow-300">&apos;PENDING&apos;</span>;{'\n'}
                    &#125;;{'\n\n'}
                    <span className="text-purple-400">export const</span> <span className="text-blue-400">useInvoices</span> = (tenantId: <span className="text-blue-300">string</span>) =&gt; &#123;{'\n'}
                    {'  '}<span className="text-purple-400">return</span> <span className="text-blue-400">useQuery</span>&lt;<span className="text-yellow-300">Invoice</span>[]&gt;(&#123;{'\n'}
                    {'    '}queryKey: [<span className="text-emerald-300">&apos;invoices&apos;</span>, tenantId],{'\n'}
                    {'    '}queryFn: <span className="text-purple-400">async</span> () =&gt; &#123;{'\n'}
                    {'      '}<span className="text-purple-400">const</span> &#123; data &#125; = <span className="text-purple-400">await</span> axios.get(<span className="text-emerald-300">`/api/invoices`</span>);{'\n'}
                    {'      '}<span className="text-purple-400">return</span> data;{'\n'}
                    {'    '}&#125;,{'\n'}
                    {'  '}&#125;);{'\n'}
                    &#125;;
                  </code>
                </pre>
              </div>

              {/* Technology Stack Cards - Compact, cohesive, uniform gaps */}
              <div className="sm:col-span-4 flex flex-col gap-1.5 xl:gap-2.5 my-auto">
                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-[10px] xl:text-xs font-bold shrink-0">⚛️</div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">React</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">Frontend</div>
                  </div>
                </div>

                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-[9px] xl:text-[10px] font-bold shrink-0">TS</div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">TypeScript</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">Language</div>
                  </div>
                </div>

                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 text-[10px] xl:text-xs font-bold shrink-0">⬢</div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">Node.js</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">API Layer</div>
                  </div>
                </div>

                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-[10px] xl:text-xs font-bold shrink-0">🐘</div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">PostgreSQL</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">Database</div>
                  </div>
                </div>

                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <svg
                      viewBox="0 0 32 24"
                      aria-hidden="true"
                      className="h-4 w-4 xl:h-5 xl:w-5"
                    >
                      <text
                        x="3"
                        y="12.5"
                        fill="#f8fafc"
                        fontFamily="Arial, sans-serif"
                        fontSize="10"
                        fontWeight="700"
                      >
                        aws
                      </text>
                      <path
                        d="M4 16.5c6.2 3.6 14.6 3.8 23.5-.2"
                        fill="none"
                        stroke="#f59e0b"
                        strokeLinecap="round"
                        strokeWidth="1.8"
                      />
                      <path
                        d="m23.8 15.2 3.9.8-1.4 3.4"
                        fill="none"
                        stroke="#f59e0b"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">AWS</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">Cloud Platform</div>
                  </div>
                </div>

                <div className="h-[36px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors">
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-400/10 border border-blue-400/30 flex items-center justify-center text-blue-400 text-[10px] xl:text-xs font-bold shrink-0">🐳</div>
                  <div>
                    <div className="text-[11px] xl:text-xs font-bold text-white leading-tight">Docker</div>
                    <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium">Containerized</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exactly 3 Statistics Cards */}
            <div className="mt-2.5 xl:mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 xl:gap-3 bg-navy-950/90 border border-slate-800 p-2.5 xl:p-3.5 rounded-xl shadow-xl">
              <div className="flex items-center gap-2.5 xl:gap-3">
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                </div>
                <div>
                  <div className="text-sm xl:text-base font-bold text-white">4+ Years</div>
                  <div className="text-[11px] xl:text-xs text-slate-300 font-medium">Experience</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 xl:gap-3">
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm xl:text-base font-bold text-white">75%+</div>
                  <div className="text-[11px] xl:text-xs text-slate-300 font-medium">Test Coverage</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 xl:gap-3">
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Layers className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm xl:text-base font-bold text-white">Enterprise Delivery</div>
                  <div className="text-[11px] xl:text-xs text-slate-300 font-medium">Track Record</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
