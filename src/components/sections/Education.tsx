import React from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { educationList } from "@/data/education";
import { Calendar, ExternalLink, GraduationCap, MapPin } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-16 lg:py-20 bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="mb-3">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              EDUCATION & ACADEMIC FOUNDATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Academic foundation for dependable software
          </h2>
          <p className="max-w-3xl text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-8 lg:mb-10">
            Formal computer-science education supporting my work in secure applications, software quality, cloud systems, and product engineering.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {educationList.map((edu, idx) => (
            <FadeIn key={edu.id} delay={idx * 0.15}>
              <article className="h-full rounded-xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-md hover:border-emerald-500/40 transition-all p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {edu.badge}
                  </span>

                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {edu.institution}
                  </h3>

                  <div className="text-base font-semibold text-slate-700 dark:text-slate-200">
                    {edu.degree}
                  </div>

                  <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-300">
                    <MapPin className="w-4 h-4" />
                    <span>{edu.location}</span>
                  </div>

                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {edu.description}
                  </p>

                  <div className="space-y-3 pt-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-300">
                      {edu.focusLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-navy-950/70 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={edu.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${edu.actionLabel} for ${edu.institution}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-emerald-500/50 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:hover:bg-slate-800 dark:hover:text-emerald-300 dark:focus-visible:ring-offset-navy-900"
                  >
                    <span>{edu.actionLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
