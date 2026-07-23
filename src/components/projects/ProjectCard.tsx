"use client";

import React from "react";
import { ProjectItem } from "@/types";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  ExternalLink,
} from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
  variant?: "featured" | "standard" | "compact";
  onReadCaseStudy?: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  variant = "standard",
  onReadCaseStudy,
}: ProjectCardProps) {
  const isCompact = variant === "compact" || project.isCompact;
  const isFeatured = variant === "featured";

  // Limit contributions and tech tags according to card rules
  const contributions = project.contributions?.slice(0, isCompact ? 4 : 3) ?? [];
  const techStack = project.techStack.slice(0, isCompact ? 6 : 8);

  // Compact variant for supporting projects (PACES, Digital Academy, Falcon, STEAR)
  if (isCompact) {
    return (
      <article
        data-variant="compact"
        className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1120] p-5 shadow-xl transition-all duration-300 hover:border-slate-700 space-y-4"
      >
        <div className="space-y-3 flex-1 flex flex-col justify-between">
          <div className="space-y-2.5">
            {/* Header: Category & Status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                {project.categoryLabel || project.category}
              </span>
              {project.status && (
                <span className="text-[11px] text-slate-400 font-medium">
                  {project.status}
                </span>
              )}
            </div>

            {/* Title & Role/Dates */}
            <div>
              <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                {project.title}
              </h4>
              <div className="flex flex-wrap items-center gap-2 text-xs mt-1">
                <span className="font-semibold text-emerald-400">
                  {project.role}
                </span>
                {project.dates && (
                  <span className="text-slate-400 font-mono text-[11px]">
                    · {project.dates}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Contributions (Up to 4) */}
          {contributions.length > 0 && (
            <ul className="space-y-2 pt-1 border-t border-slate-800/80">
              {contributions.map((contrib) => (
                <li
                  key={contrib}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{contrib}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tech Stack Tags (Up to 6) */}
        <div className="pt-3 border-t border-slate-800/80">
          <div className="flex flex-wrap gap-1.5">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-[#060A12] px-2 py-0.5 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    );
  }

  // Featured and Standard cards use the exact same strict 8-step order:
  // 1. Category and status
  // 2. Project title
  // 3. Role, dates, and visibility
  // 4. Project context ("PROJECT CONTEXT")
  // 5. Maximum three key contributions
  // 6. Representative technical flow ("REPRESENTATIVE TECHNICAL FLOW")
  // 7. Maximum eight technology tags
  // 8. One relevant action
  const isPrivate = project.status?.toLowerCase().includes("private");

  return (
    <article
      data-variant={variant}
      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-slate-700 space-y-6"
    >
      <div className="space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          
          {/* 1. Category and Status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              {project.categoryLabel || project.category}
            </span>
            {project.status && (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-[#060A12] px-2.5 py-1 rounded-full border border-slate-800 font-medium">
                {project.status}
              </span>
            )}
          </div>

          {/* 2. Project Title */}
          <h3 className={`font-extrabold text-white tracking-tight ${isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
            {project.title}
          </h3>

          {/* 3. Role, Dates, and Visibility */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-emerald-400">
              {project.role}
            </span>
            {project.dates && (
              <span className="text-slate-400 font-mono text-xs">
                · {project.dates}
              </span>
            )}
          </div>

          {/* 4. Project Context */}
          <div className="rounded-xl border border-slate-800 bg-[#060A12] p-4 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              PROJECT CONTEXT
            </p>
            <p className="text-sm leading-relaxed text-slate-200">
              {project.projectContext || project.problemStatement || project.description}
            </p>
          </div>

          {/* 5. Maximum Three Key Contributions */}
          {contributions.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <ul className="space-y-2.5">
                {contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 6. Representative Technical Flow */}
          {project.technicalFlow && (
            <div className="rounded-xl border border-slate-800 bg-[#060A12] p-4 space-y-3 max-w-full overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Layers3 className="h-4 w-4 text-emerald-400 shrink-0" />
                  REPRESENTATIVE TECHNICAL FLOW
                </span>
                {isPrivate && (
                  <span className="text-[10px] text-slate-400 italic">
                    Representative workflow — no confidential production data
                  </span>
                )}
              </div>

              {/* Flow Steps: Wrap vertically on mobile, horizontal on desktop */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300 pt-1">
                {project.technicalFlow.split(" → ").map((step, sIdx, arr) => (
                  <React.Fragment key={`${project.id}-${step}-${sIdx}`}>
                    <span className="px-2.5 py-1 rounded-md bg-[#0B1120] border border-slate-800 text-slate-200 font-semibold break-words">
                      {step}
                    </span>
                    {sIdx < arr.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 7. Maximum Eight Technology Tags & 8. One Relevant Action */}
      <footer className="space-y-5 border-t border-slate-800/80 pt-5">
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-800 bg-[#060A12] px-3 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 8. One Relevant Action */}
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#131C2E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>View live product</span>
            <ExternalLink className="h-4 w-4 text-emerald-400" />
          </a>
        ) : onReadCaseStudy ? (
          <button
            type="button"
            onClick={() => onReadCaseStudy(project)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#131C2E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>{project.actionText || "View case study"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        ) : null}
      </footer>
    </article>
  );
}
