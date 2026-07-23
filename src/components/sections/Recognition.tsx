"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  Building2,
  Download,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { recognitions } from "@/data/recognition";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";

interface PdfViewerState {
  title: string;
  label: "Redacted for Privacy" | "Credential Available";
  documents: {
    label: string;
    url: string;
  }[];
  verificationUrl?: string;
}

export function Recognition() {
  const [activePdfViewer, setActivePdfViewer] =
    useState<PdfViewerState | null>(null);
  const [activeDocumentIndex, setActiveDocumentIndex] = useState(0);
  const pdfDialogRef = useRef<HTMLDivElement>(null);
  const closePdfViewer = useCallback(() => setActivePdfViewer(null), []);
  const activeDocument =
    activePdfViewer?.documents[activeDocumentIndex] ?? null;

  useAccessibleDialog({
    active: Boolean(activePdfViewer),
    onClose: closePdfViewer,
    dialogRef: pdfDialogRef,
  });

  return (
    <section
      id="recognition"
      className="scroll-mt-20 bg-navy-950 py-20 transition-colors lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-3">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Honors &amp; Verification
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px]">
            Recognition backed by evidence
          </h2>
          <p className="mb-8 mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 lg:mb-10">
            Selected team recognition, employer-issued evidence, and technical
            credentials supporting my engineering experience.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {recognitions.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.15} className="h-full">
              <Card className="group flex h-full flex-col overflow-hidden border-slate-200 bg-white shadow-lg transition-all hover:border-emerald-500/40 dark:border-slate-800 dark:bg-navy-850">
                <div className="flex min-h-14 items-center justify-between gap-2 border-b border-slate-800 bg-navy-950 px-4 py-3">
                  <Badge variant="emerald">{item.evidenceType}</Badge>
                  <span className="text-right text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                    {item.statusLabel}
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800 bg-slate-100">
                  <Image
                    src={item.thumbnailUrl}
                    alt={`${item.title} evidence document preview`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  {item.statusLabel === "Redacted for Privacy" && (
                    <span className="absolute left-3 top-3 rounded-md border border-slate-700/70 bg-navy-950/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-200 shadow-md backdrop-blur-sm">
                      Redacted preview
                    </span>
                  )}
                </div>

                <CardContent className="flex flex-1 flex-col justify-between space-y-5 p-6">
                  <div className={item.records ? "space-y-3" : "space-y-4"}>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-emerald-400 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                        {item.issuer} · {item.date}
                      </p>
                    </div>

                    {item.context && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>{item.context}</span>
                      </div>
                    )}

                    {item.badge && (
                      <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                        {item.badge}
                      </span>
                    )}

                    {item.records && (
                      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 px-3 dark:divide-slate-800 dark:border-slate-800 dark:bg-navy-950">
                        {item.records.map((record) => (
                          <div
                            key={record.company}
                            className="py-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-bold text-slate-900 dark:text-white">
                                  {record.company}
                                </p>
                                <p className="mt-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  {record.role}
                                </p>
                              </div>
                              <p className="shrink-0 text-right text-[10px] text-slate-500 dark:text-slate-300">
                                {record.period}
                              </p>
                            </div>
                            <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
                              {record.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <p
                      className={`${
                        item.records ? "text-xs" : "text-sm"
                      } leading-[1.65] text-slate-700 dark:text-slate-200`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="w-full justify-center gap-2 text-xs font-semibold"
                      onClick={() => {
                        setActiveDocumentIndex(0);
                        setActivePdfViewer({
                          title: item.title,
                          label: item.statusLabel,
                          documents: item.documents,
                          verificationUrl: item.verificationUrl,
                        });
                      }}
                    >
                      <FileText className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{item.actionLabel}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        {activePdfViewer && activeDocument && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="recognition-pdf-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-3 backdrop-blur-md sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closePdfViewer();
              }
            }}
          >
            <div
              ref={pdfDialogRef}
              tabIndex={-1}
              className="relative flex h-[85vh] w-full max-w-5xl flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl lg:h-[90vh]"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-800 bg-[#060A12] px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 id="recognition-pdf-title" className="truncate text-base font-bold text-white sm:text-lg">
                        {activePdfViewer.title}
                      </h3>
                      <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                        {activePdfViewer.label}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-slate-400">
                      {activeDocument.label} · Public evidence document
                    </p>
                    {activePdfViewer.verificationUrl && (
                      <a
                        href={activePdfViewer.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                      >
                        Verify credential
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={activeDocument.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#131C2E] p-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#1E293B] hover:text-white sm:flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
                    Open in new tab
                  </a>
                  <a
                    href={activeDocument.url}
                    download
                    className="hidden items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#131C2E] p-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#1E293B] hover:text-white sm:flex"
                  >
                    <Download className="h-3.5 w-3.5 text-emerald-400" />
                    Download
                  </a>
                  <button
                    type="button"
                    aria-label="Close PDF viewer"
                    onClick={closePdfViewer}
                    className="min-h-11 min-w-11 rounded-full bg-[#131C2E] p-2 text-slate-400 transition-colors hover:bg-[#1E293B] hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {activePdfViewer.documents.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Employment evidence documents"
                  className="flex shrink-0 gap-1 border-b border-slate-800 bg-[#0B1120] px-5 pt-3"
                >
                  {activePdfViewer.documents.map((document, index) => (
                    <button
                      key={document.label}
                      type="button"
                      role="tab"
                      aria-selected={activeDocumentIndex === index}
                      onClick={() => setActiveDocumentIndex(index)}
                      className={`min-h-11 rounded-t-lg border-x border-t px-4 py-2 text-xs font-semibold transition-colors ${
                        activeDocumentIndex === index
                          ? "border-slate-700 bg-[#060A12] text-emerald-400"
                          : "border-transparent text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {document.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="relative h-full w-full flex-1 overflow-hidden bg-[#060A12]">
                <object
                  key={activeDocument.url}
                  data={activeDocument.url}
                  type="application/pdf"
                  className="h-full w-full border-none"
                >
                  <iframe
                    src={activeDocument.url}
                    title={`${activePdfViewer.title} - ${activeDocument.label}`}
                    className="h-full w-full border-none"
                  />
                </object>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#0B1120] px-5 py-3">
                <p className="text-xs text-slate-400">
                  Privacy-safe public evidence copy
                </p>
                <div className="flex items-center gap-2 sm:hidden">
                  <a
                    href={activeDocument.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#131C2E] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
                    Open
                  </a>
                  <a
                    href={activeDocument.url}
                    download
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#131C2E] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5 text-emerald-400" />
                    Download
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
