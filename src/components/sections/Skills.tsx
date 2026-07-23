import React from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { primaryStack, howIWorkPractices, skillCategories } from "@/data/skills";
import {
  Code2,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Bot,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function Skills() {
  const iconMap: Record<string, React.ElementType> = {
    Code2,
    Server,
    Database,
    Cloud,
    ShieldCheck,
    Bot,
  };

  return (
    <section id="skills" className="scroll-mt-20 py-20 lg:py-24 bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Section Header */}
        <FadeIn>
          <div className="mb-3">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              TECHNICAL CAPABILITIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight mb-3">
            Skills proven through real systems
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-4xl mb-8 lg:mb-10 leading-relaxed">
            Technologies and engineering practices applied across enterprise platforms, e-commerce products, cloud services, secure university systems, and AI-powered browser tooling.
          </p>
        </FadeIn>

        {/* 2. Primary Stack Row */}
        <FadeIn delay={0.1}>
          <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 mb-8 lg:mb-10 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>PRIMARY STACK</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {primaryStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-[#131C2E] text-emerald-300 border border-emerald-500/30 font-mono text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-lg shadow-sm hover:border-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 3. Six Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-10">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <FadeIn key={category.id} delay={idx * 0.08} className="h-full">
                <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 shadow-xl hover:border-slate-700 transition-all h-full flex flex-col justify-between space-y-5">
                  <div className="space-y-4 flex-1 flex flex-col">
                    
                    {/* Header: Restrained Category Icon & Title */}
                    <div className="flex items-center gap-3 border-b border-slate-800 pb-3.5 shrink-0">
                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skill Tags List */}
                    <div className="flex flex-wrap gap-2 pt-1 flex-1 align-content-start">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#060A12] text-slate-300 border border-slate-800 hover:border-slate-700 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* 4. Project Evidence Footer ("USED IN") */}
                  {category.usedIn && category.usedIn.length > 0 && (
                    <div className="border-t border-slate-800/80 pt-3.5 space-y-1 shrink-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        USED IN:
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        {category.usedIn.slice(0, 4).map((proj, pIdx) => (
                          <React.Fragment key={proj}>
                            <a
                              href="#projects"
                              className="text-emerald-400/70 hover:text-emerald-400 font-medium text-[11px] hover:underline transition-colors"
                            >
                              {proj}
                            </a>
                            {pIdx < Math.min(category.usedIn!.length, 4) - 1 && (
                              <span className="text-slate-600/70">·</span>
                            )}
                          </React.Fragment>
                        ))}
                        {category.usedIn.length > 4 && (
                          <a
                            href="#projects"
                            className="text-slate-300 hover:text-emerald-400 text-[11px] font-medium transition-colors"
                          >
                            + {category.usedIn.length - 4} more
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* 5. How I Work Row */}
        <FadeIn delay={0.4}>
          <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>HOW I WORK</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {howIWorkPractices.map((practice) => (
                <span
                  key={practice}
                  className="font-sans text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg bg-[#060A12] border border-slate-800 text-slate-200 hover:border-slate-700 transition-colors"
                >
                  {practice}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
