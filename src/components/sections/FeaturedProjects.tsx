"use client";

import { useCallback, useRef, useState } from "react";
import { CheckCircle, X, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { ProjectItem } from "@/types";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const caseStudyDialogRef = useRef<HTMLDivElement>(null);
  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);

  useAccessibleDialog({
    active: Boolean(selectedProject),
    onClose: closeCaseStudy,
    dialogRef: caseStudyDialogRef,
  });

  const petronasEInvoice = projects.find((p) => p.id === "petronas-einvoice");
  const jobCopilot = projects.find((p) => p.id === "job-copilot");
  const astaPortal = projects.find((p) => p.id === "asta-portal");
  const marketBangla = projects.find((p) => p.id === "marketbangla");
  const compactProjects = projects.filter((p) => p.isCompact);

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-navy-950 py-20 transition-colors lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn>
          <div className="mb-3">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              FEATURED CASE STUDIES
            </span>
          </div>
          <h2 className="mb-8 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:mb-10 lg:text-[42px]">
            Selected systems I have helped build
          </h2>
        </FadeIn>

        <div className="space-y-8 lg:space-y-10">
          
          {/* 1. PETRONAS E-Invoice (Full-width featured card) */}
          {petronasEInvoice && (
            <FadeIn>
              <ProjectCard
                project={petronasEInvoice}
                variant="featured"
                onReadCaseStudy={setSelectedProject}
              />
            </FadeIn>
          )}

          {/* 2. Job Copilot & AStA Portal (Two half-width cards) */}
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
            {jobCopilot && (
              <FadeIn delay={0.1} className="h-full">
                <ProjectCard
                  project={jobCopilot}
                  variant="standard"
                  onReadCaseStudy={setSelectedProject}
                />
              </FadeIn>
            )}
            {astaPortal && (
              <FadeIn delay={0.2} className="h-full">
                <ProjectCard
                  project={astaPortal}
                  variant="standard"
                  onReadCaseStudy={setSelectedProject}
                />
              </FadeIn>
            )}
          </div>

          {/* 3. MarketBangla.com (Full-width product-ownership card) */}
          {marketBangla && (
            <FadeIn delay={0.3}>
              <ProjectCard
                project={marketBangla}
                variant="featured"
                onReadCaseStudy={setSelectedProject}
              />
            </FadeIn>
          )}

          {/* 4. PACES, Digital Academy, Falcon, and STEAR (Compact two-column cards) */}
          {compactProjects.length > 0 && (
            <div className="space-y-6 pt-4">
              <div className="border-t border-slate-800 pt-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  ADDITIONAL ENTERPRISE PROJECTS
                </h3>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-6">
                {compactProjects.map((project, index) => (
                  <FadeIn
                    key={project.id}
                    delay={index * 0.08}
                    className="h-full"
                  >
                    <ProjectCard
                      project={project}
                      variant="compact"
                      onReadCaseStudy={setSelectedProject}
                    />
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Case Study Detailed Modal Overlay */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-md"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeCaseStudy();
            }}
          >
            <div
              ref={caseStudyDialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              tabIndex={-1}
              className="relative max-h-[90vh] w-full max-w-2xl space-y-6 overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1120] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={closeCaseStudy}
                className="absolute right-4 top-4 min-h-11 min-w-11 rounded-full bg-[#060A12] p-2 text-slate-400 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2 pr-8">
                <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  {selectedProject.category}
                </span>
                <h3 id="case-study-title" className="text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-emerald-400">
                    {selectedProject.role}
                  </span>
                  {selectedProject.dates && (
                    <span className="text-slate-400 font-mono text-xs">
                      · {selectedProject.dates}
                    </span>
                  )}
                </div>
              </div>

              {/* Project Context */}
              <div className="rounded-xl border border-slate-800 bg-[#060A12] p-4 text-sm leading-relaxed text-slate-200">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-emerald-400">
                  PROJECT CONTEXT
                </span>
                {selectedProject.projectContext || selectedProject.problemStatement || selectedProject.description}
              </div>

              {/* Key Contributions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  KEY CONTRIBUTIONS
                </h4>
                <ul className="space-y-2">
                  {(selectedProject.contributions || [selectedProject.description])
                    .slice(0, 3)
                    .map((contribution) => (
                      <li
                        key={contribution}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                      >
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{contribution}</span>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Technical Flow */}
              {selectedProject.technicalFlow && (
                <div className="space-y-2 border-t border-slate-800 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    REPRESENTATIVE TECHNICAL FLOW
                  </h4>
                  <div className="rounded-xl border border-slate-800 bg-[#060A12] p-4 font-mono text-xs text-emerald-300">
                    {selectedProject.technicalFlow}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div className="space-y-2 border-t border-slate-800 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  TECHNOLOGY STACK
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#060A12] px-3 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <span>View live product</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <Button
                  variant="secondary"
                  onClick={closeCaseStudy}
                  className="rounded-xl bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white text-xs font-semibold"
                >
                  Close case study
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
