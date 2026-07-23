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
    <section className="relative flex flex-1 items-center overflow-hidden bg-navy-950 bg-grid-pattern pt-24 pb-10 sm:pt-28 lg:py-16 xl:py-24 text-white opacity-95 w-full max-w-full min-w-0">
      {/* Background glow accents */}
      <div className="emerald-glow -top-20 -left-20 opacity-40 pointer-events-none" />
      <div className="emerald-glow bottom-0 right-0 opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 min-w-0 w-full max-w-full">
        {/* 3-Column Responsive Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(330px,1.05fr)_minmax(170px,0.42fr)] gap-5 sm:gap-8 xl:gap-10 items-start lg:items-center w-full max-w-full min-w-0">
          
          {/* Column 1: Left Content (Spans 2 rows on desktop) */}
          <div className="lg:col-span-1 lg:row-span-2 space-y-3 sm:space-y-3.5 xl:space-y-5 lg:self-center min-w-0 w-full max-w-full">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 xl:px-3.5 xl:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs xl:text-sm font-medium max-w-full">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              Available for Software Engineering Opportunities
            </div>

            {/* Headline with exact wrapping */}
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[46px] 2xl:text-[56px] font-extrabold tracking-tight leading-[1.2] xl:leading-[1.22] text-white max-w-full">
              I build secure,<br className="hidden sm:inline" />{" "}
              <span className="inline-block bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                scalable digital products.
              </span>
            </h1>

            {/* Supporting Positioning */}
            <p className="text-slate-200 text-sm sm:text-base xl:text-lg leading-[1.6] xl:leading-[1.65] font-normal max-w-[50ch] w-full">
              Full Stack Software Engineer building secure enterprise systems, cloud applications, and AI-powered products.
            </p>

            {/* Location & Availability tags */}
            <div className="flex flex-wrap items-center gap-3 xl:gap-3.5 text-xs xl:text-sm font-medium text-slate-200 pt-0.5 xl:pt-1 w-full max-w-full min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <MapPin className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400 shrink-0" />
                <span>Frankfurt am Main, Germany</span>
              </div>
              <span className="text-slate-600 hidden xs:inline">•</span>
              <div className="flex items-center gap-1.5 shrink-0">
                <Globe className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400 shrink-0" />
                <span>Open to relocation</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 xl:gap-4 pt-1 xl:pt-2 w-full max-w-full min-w-0">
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

            {/* Parallel Social Links Row */}
            <div className="pt-3 xl:pt-4 border-t border-slate-800/80 w-full max-w-full min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 xl:gap-4 text-[12px] xl:text-[13px] font-semibold text-slate-200 w-full max-w-full min-w-0">
                <a
                  href="https://www.linkedin.com/in/arfat-hossain-de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-10 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Linkedin className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400 shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/arafatruetbd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-10 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Github className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400 shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://gitlab.com/arafat.ruet.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-10 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Gitlab className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-orange-400 shrink-0" />
                  <span>GitLab</span>
                </a>
                <a
                  href="https://dev.to/arafatruetbd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-10 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <Newspaper className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400 shrink-0" />
                  <span>Blog</span>
                </a>
                <a
                  href="https://www.researchgate.net/profile/Arfat-Hossain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 xl:min-h-10 items-center gap-1.5 rounded-md transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                >
                  <span className="font-extrabold text-blue-400 text-xs xl:text-sm">R<sup>G</sup></span>
                  <span>ResearchGate</span>
                </a>
              </div>
            </div>

          </div>

          {/* Column 2: Center Code Preview Column */}
          <div className="lg:col-span-1 lg:col-start-2 lg:row-start-1 w-full max-w-full min-w-0 bg-navy-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl resize-none">
            {/* Header controls */}
            <div className="bg-navy-900 px-3.5 py-2 border-b border-slate-800 flex items-center justify-between w-full min-w-0 overflow-hidden">
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-slate-300 font-semibold truncate">
                InvoiceService.tsx
              </span>
              <div className="w-5 shrink-0" />
            </div>

            {/* Path bar */}
            <div className="bg-navy-950/80 px-3.5 py-1 border-b border-slate-800/60 font-mono text-[10px] xl:text-[11px] text-slate-400 truncate w-full min-w-0">
              src / services / InvoiceService.tsx
            </div>

            {/* Code Content */}
            <pre className="p-3 font-mono text-[10px] xl:text-[11px] leading-relaxed text-slate-200 w-full max-w-full min-w-0 overflow-x-auto overflow-y-hidden whitespace-pre resize-none select-none">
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

          {/* Column 3: Right Technology Column */}
          <div className="lg:col-span-1 lg:col-start-3 lg:row-start-1 w-full max-w-full min-w-0 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2 xl:gap-2.5 my-auto">
            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
              <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-[10px] xl:text-xs font-bold shrink-0">⚛️</div>
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">React</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">Frontend</div>
              </div>
            </div>

            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
              <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-[9px] xl:text-[10px] font-bold shrink-0">TS</div>
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">TypeScript</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">Language</div>
              </div>
            </div>

            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
              <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 text-[10px] xl:text-xs font-bold shrink-0">⬢</div>
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">Node.js</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">API Layer</div>
              </div>
            </div>

            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
              <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-[10px] xl:text-xs font-bold shrink-0">🐘</div>
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">PostgreSQL</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">Database</div>
              </div>
            </div>

            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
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
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">AWS</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">Cloud Platform</div>
              </div>
            </div>

            <div className="h-[40px] xl:h-[44px] px-2.5 xl:px-3 rounded-xl bg-navy-850 border border-slate-800 flex items-center gap-2 xl:gap-2.5 shadow-md hover:border-emerald-500/40 transition-colors min-w-0">
              <div className="w-5 h-5 xl:w-6 xl:h-6 rounded bg-blue-400/10 border border-blue-400/30 flex items-center justify-center text-blue-400 text-[10px] xl:text-xs font-bold shrink-0">🐳</div>
              <div className="min-w-0 overflow-hidden">
                <div className="text-[11px] xl:text-xs font-bold text-white leading-tight truncate">Docker</div>
                <div className="text-[9px] xl:text-[10px] text-slate-300 font-medium truncate">Containerized</div>
              </div>
            </div>
          </div>

          {/* Row 2: Statistics Panel (Spans Center and Right Columns on desktop) */}
          <div className="lg:col-span-2 lg:col-start-2 lg:row-start-2 w-full max-w-full min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-2.5 xl:gap-3 bg-navy-950/90 border border-slate-800 p-3 xl:p-3.5 rounded-xl shadow-xl">
            <div className="flex items-center gap-2.5 xl:gap-3 min-w-0">
              <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Clock className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm xl:text-base font-bold text-white truncate">4+ Years</div>
                <div className="text-[11px] xl:text-xs text-slate-300 font-medium truncate">Experience</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 xl:gap-3 min-w-0">
              <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="text-sm xl:text-base font-bold text-white truncate">75%+</div>
                <div className="text-[11px] xl:text-xs text-slate-300 font-medium truncate">Test Coverage</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 xl:gap-3 min-w-0">
              <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Layers className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="text-sm xl:text-base font-bold text-white truncate">Enterprise Delivery</div>
                <div className="text-[11px] xl:text-xs text-slate-300 font-medium truncate">Track Record</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
