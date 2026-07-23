"use client";

import React, { useCallback, useRef, useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { experiences } from "@/data/experience";
import {
  Calendar,
  MapPin,
  CheckCircle,
  Building2,
  ExternalLink,
  ShieldCheck,
  X,
  Layers,
  Award,
  FileText,
  Download,
} from "lucide-react";
import { ExperienceItem } from "@/types";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${part}-${i}`} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function Experience() {
  const [selectedProjectsModal, setSelectedProjectsModal] = useState<ExperienceItem | null>(null);
  const [selectedVerificationModal, setSelectedVerificationModal] = useState<ExperienceItem | null>(null);
  const [activePdfViewer, setActivePdfViewer] = useState<{
    title: string;
    pdfUrl: string;
  } | null>(null);
  const projectsDialogRef = useRef<HTMLDivElement>(null);
  const verificationDialogRef = useRef<HTMLDivElement>(null);
  const pdfDialogRef = useRef<HTMLDivElement>(null);

  const closeProjectsModal = useCallback(() => setSelectedProjectsModal(null), []);
  const closeVerificationModal = useCallback(() => setSelectedVerificationModal(null), []);
  const closePdfViewer = useCallback(() => setActivePdfViewer(null), []);

  const getCertificate = useCallback((experience: ExperienceItem) => {
    const pdfUrl =
      experience.id === "patricius"
        ? "/documents/certificates/Patricius_IT_Experience_Certificate_Redacted.pdf"
        : "/documents/certificates/MarketBangla_Experience_Certificate_Redacted.pdf";

    return {
      title: `${experience.company} Experience Certificate`,
      pdfUrl,
    };
  }, []);

  useAccessibleDialog({
    active: Boolean(selectedProjectsModal) && !activePdfViewer,
    onClose: closeProjectsModal,
    dialogRef: projectsDialogRef,
  });

  useAccessibleDialog({
    active: Boolean(selectedVerificationModal) && !activePdfViewer,
    onClose: closeVerificationModal,
    dialogRef: verificationDialogRef,
  });

  useAccessibleDialog({
    active: Boolean(activePdfViewer),
    onClose: closePdfViewer,
    dialogRef: pdfDialogRef,
  });

  return (
    <section id="experience" className="py-20 lg:py-24 bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn>
          <div className="mb-3">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              CAREER & IMPACT
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight mb-8 lg:mb-10">
            Professional Experience
          </h2>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-8 lg:space-y-10 pl-6 sm:pl-10">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.2}>
              <div className="relative group">
                
                {/* Connected Dot Node - Centered on vertical line */}
                <div className="absolute left-[-33px] sm:left-[-51px] top-[38px] sm:top-[48px] -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-navy-950 border-4 border-emerald-500 shadow-md group-hover:scale-125 transition-transform z-10" />

                {/* Standardized Reusable Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800 shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between space-y-6">
                  
                  <div>
                    {/* Header: Company, Progression / Role, Period, Location */}
                    <div className="border-b border-slate-800 pb-5 mb-5 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div>
                          <h3 className="text-2xl font-extrabold text-white">
                            {exp.company}
                          </h3>

                          {/* Client Assignment Badge for Patricius IT */}
                          {exp.assignment && (
                            <div className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{exp.assignment}</span>
                            </div>
                          )}

                          {/* Primary Role (if no progression list) */}
                          {!exp.progression && (
                            <div className="text-emerald-400 font-semibold text-base mt-1">
                              {exp.role}
                            </div>
                          )}
                        </div>

                        {/* Date & Location */}
                        <div className="flex flex-col sm:items-end text-xs sm:text-sm text-slate-300 space-y-1 shrink-0">
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
                            <Calendar className="w-4 h-4 text-emerald-500" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <MapPin className="w-4 h-4 text-slate-400" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Career Progression Display for Market Bangla */}
                      {exp.progression && exp.progression.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Career Progression
                          </div>
                          <div className="space-y-1.5 pl-3 border-l-2 border-emerald-500/40">
                            {exp.progression.map((prog) => (
                              <div key={`${exp.id}-${prog.role}-${prog.period}`} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm gap-1">
                                <span className="font-semibold text-white">
                                  {prog.role}
                                </span>
                                <span className="font-mono text-emerald-400 text-xs shrink-0">
                                  {prog.period}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Role Summary (Regular text instead of italic) */}
                    <div className="rounded-xl bg-[#060A12] border border-slate-800/90 p-4 mb-5">
                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed not-italic">
                        {exp.summary}
                      </p>
                    </div>

                    {/* Maximum 4 Bullets with Bold Opening Phrase */}
                    <ul className="space-y-3 mb-6">
                      {exp.highlights.slice(0, 4).map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-[72ch]">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{renderFormattedText(highlight)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack & Action Buttons */}
                  <div className="pt-5 border-t border-slate-800/80 space-y-4">
                    {/* Technology Stack Tags (Max 2 rows) */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
                        Tech Stack:
                      </span>
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#060A12] text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Standardized Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectsModal(exp)}
                        className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-xl bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white font-semibold text-xs sm:text-sm transition-colors"
                      >
                        <Layers className="w-4 h-4 text-emerald-400" />
                        <span>View related {exp.relatedProjects ? "projects" : "systems"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedVerificationModal(exp)}
                        className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-xl bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white font-semibold text-xs sm:text-sm transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>View experience verification</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* View Related Projects / Systems Modal */}
        {selectedProjectsModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="related-projects-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeProjectsModal();
            }}
          >
            <div
              ref={projectsDialogRef}
              tabIndex={-1}
              className="bg-[#0B1120] border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={closeProjectsModal}
                aria-label="Close related projects dialog"
                className="absolute top-4 right-4 min-h-11 min-w-11 p-2 rounded-full bg-[#060A12] text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1.5 pr-8">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {selectedProjectsModal.company}
                </div>
                <h3 id="related-projects-title" className="text-xl font-bold text-white">
                  Related {selectedProjectsModal.relatedProjects ? "Projects" : "Systems"}
                </h3>
              </div>

              <p className="text-xs text-slate-300">
                Key enterprise modules and software solutions built under {selectedProjectsModal.company}:
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {(selectedProjectsModal.relatedProjects || selectedProjectsModal.relatedSystems || []).map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#060A12] text-emerald-300 border border-slate-800 flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <a
                  href="#projects"
                  onClick={closeProjectsModal}
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline"
                >
                  Go to Projects section <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={closeProjectsModal}
                  className="min-h-11 px-4 py-2 rounded-xl bg-[#131C2E] text-white text-xs font-semibold hover:bg-[#1E293B] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Experience Verification (Employment Evidence) Modal */}
        {selectedVerificationModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-verification-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeVerificationModal();
            }}
          >
            <div
              ref={verificationDialogRef}
              tabIndex={-1}
              className="bg-[#0B1120] border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={closeVerificationModal}
                aria-label="Close experience verification dialog"
                className="absolute top-4 right-4 min-h-11 min-w-11 p-2 rounded-full bg-[#060A12] text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-start gap-4 border-b border-slate-800 pb-4 pr-8">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="experience-verification-title" className="text-xl font-bold text-white">
                    Employment Evidence
                  </h3>
                  <div className="text-xs text-slate-300 mt-0.5">
                    Experience certificate issued by {selectedVerificationModal.company}
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400 mt-1 font-semibold">
                    Issued: 20 June 2025
                  </div>
                </div>
              </div>

              {/* Redacted Certificate Real Page 1 Preview Card (Entire Card Clickable) */}
              <div
                tabIndex={0}
                role="button"
                aria-label={`Preview ${selectedVerificationModal.company} Experience Certificate`}
                onClick={() => {
                  setActivePdfViewer(getCertificate(selectedVerificationModal));
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivePdfViewer(getCertificate(selectedVerificationModal));
                  }
                }}
                className="min-h-11 rounded-xl bg-[#060A12] hover:bg-[#131C2E] border border-slate-800 hover:border-emerald-500/50 p-4 transition-all duration-200 cursor-pointer group flex items-center gap-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                {/* Real Page 1 Thumbnail Container */}
                <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-lg bg-[#0B1120] border border-slate-700/80 shrink-0 overflow-hidden relative shadow-md group-hover:scale-105 transition-transform">
                  <iframe
                    src={`${
                      selectedVerificationModal.id === "patricius"
                        ? "/documents/certificates/Patricius_IT_Experience_Certificate_Redacted.pdf"
                        : "/documents/certificates/MarketBangla_Experience_Certificate_Redacted.pdf"
                    }#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                    className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none border-none bg-white opacity-90"
                    tabIndex={-1}
                    title="Certificate page 1 thumbnail preview"
                  />
                  <div className="absolute inset-0 bg-navy-950/20 group-hover:bg-transparent transition-colors pointer-events-none" />
                </div>

                {/* Card Title, Metadata & Action */}
                <div className="space-y-1.5 min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                    {selectedVerificationModal.company} Experience Certificate
                  </h4>
                  <div className="text-[11px] font-mono text-slate-400">
                    Issued 20 June 2025 · Redacted for privacy
                  </div>
                  <div className="pt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
                    <span>Preview document</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Verified Details List */}
              <div className="rounded-xl bg-[#060A12] border border-slate-800 p-4 space-y-2 text-xs">
                <div className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] mb-1">
                  Verified Details
                </div>
                <div className="grid grid-cols-1 gap-2 text-slate-300">
                  <div className="flex items-start gap-2">
                    <span className="text-slate-400 font-semibold w-36 shrink-0">• Role:</span>
                    <span className="text-white font-medium">{selectedVerificationModal.role}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-slate-400 font-semibold w-36 shrink-0">• Employment period:</span>
                    <span className="text-white font-mono">{selectedVerificationModal.period}</span>
                  </div>
                  {selectedVerificationModal.assignment && (
                    <div className="flex items-start gap-2">
                      <span className="text-slate-400 font-semibold w-36 shrink-0">• Client assignment:</span>
                      <span className="text-emerald-400 font-medium">PETRONAS Digital Sdn. Bhd.</span>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <span className="text-slate-400 font-semibold w-36 shrink-0">• Work model:</span>
                    <span className="text-white font-medium">Remote</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-slate-400 font-semibold w-36 shrink-0">• Scope:</span>
                    <span className="text-slate-200">Full-stack engineering, cloud infrastructure, PostgreSQL, automated testing, security and Agile collaboration</span>
                  </div>
                </div>
              </div>

              {/* Evidence Note */}
              <p className="text-xs text-slate-400 italic leading-relaxed">
                “Employment details are supported by a certificate issued by {selectedVerificationModal.company}.”
              </p>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePdfViewer(getCertificate(selectedVerificationModal));
                  }}
                  className="min-h-11 px-4 py-2.5 rounded-xl bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>View redacted certificate</span>
                </button>

                <button
                  type="button"
                  onClick={closeVerificationModal}
                  className="min-h-11 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Larger Responsive PDF Document Viewer Modal */}
        {activePdfViewer && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-pdf-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-950/80 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closePdfViewer();
              }
            }}
          >
            <div
              ref={pdfDialogRef}
              tabIndex={-1}
              className="bg-[#0B1120] border border-slate-800 rounded-2xl max-w-5xl w-full h-[85vh] lg:h-[90vh] flex flex-col justify-between shadow-2xl relative overflow-hidden"
            >
              
              {/* Top Header Controls */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0 bg-[#060A12]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 id="experience-pdf-title" className="text-base sm:text-lg font-bold text-white truncate">
                        {activePdfViewer.title}
                      </h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Redacted for privacy
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      Employment details supported by official certificate
                    </p>
                  </div>
                </div>

                {/* Header Action Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activePdfViewer.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open PDF in new tab"
                    className="p-2 rounded-lg bg-[#131C2E] hover:bg-[#1E293B] text-slate-300 hover:text-white border border-slate-700/80 transition-colors text-xs font-semibold hidden sm:flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Open in new tab</span>
                  </a>

                  <a
                    href={activePdfViewer.pdfUrl}
                    download
                    title="Download PDF"
                    className="p-2 rounded-lg bg-[#131C2E] hover:bg-[#1E293B] text-slate-300 hover:text-white border border-slate-700/80 transition-colors text-xs font-semibold hidden sm:flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={closePdfViewer}
                    aria-label="Close PDF viewer"
                    className="min-h-11 min-w-11 p-2 rounded-full bg-[#131C2E] hover:bg-[#1E293B] text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* PDF Viewport Frame */}
              <div className="flex-1 bg-[#060A12] relative w-full h-full overflow-hidden">
                <object
                  data={activePdfViewer.pdfUrl}
                  type="application/pdf"
                  className="w-full h-full border-none"
                >
                  <iframe
                    src={activePdfViewer.pdfUrl}
                    title={activePdfViewer.title}
                    className="w-full h-full border-none"
                  >
                    <div className="p-8 text-center space-y-4 flex flex-col items-center justify-center h-full text-slate-300">
                      <p className="text-sm">
                        Unable to embed PDF directly in this browser.
                      </p>
                      <a
                        href={activePdfViewer.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
                      >
                        Click here to view or download the certificate
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </iframe>
                </object>
              </div>

              {/* Footer Controls Bar */}
              <div className="px-5 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-[#0B1120]">
                <div className="text-xs text-slate-400">
                  Viewing document: <span className="font-mono text-emerald-400">{activePdfViewer.pdfUrl}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activePdfViewer.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white font-semibold text-xs flex items-center gap-1.5 sm:hidden transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Open in new tab</span>
                  </a>

                  <a
                    href={activePdfViewer.pdfUrl}
                    download
                    className="px-3.5 py-1.5 rounded-lg bg-[#131C2E] hover:bg-[#1E293B] border border-slate-700/80 text-white font-semibold text-xs flex items-center gap-1.5 sm:hidden transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={closePdfViewer}
                    className="min-h-11 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
