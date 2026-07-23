import React from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, GraduationCap, Languages, Compass, Award } from "lucide-react";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-24 bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2 Column Symmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Header & Bio text (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <FadeIn>
              <div className="mb-2">
                <span className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  ABOUT ME
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                Engineering with product ownership
              </h2>
            </FadeIn>

            <FadeIn direction="left" className="space-y-5 text-slate-700 dark:text-slate-200 leading-[1.65] text-base sm:text-lg max-w-[65ch]">
              <p>
                I solve real problems by building reliable, secure, and scalable software. My work spans frontend development, backend microservices, cloud infrastructure, database architecture, testing, security, and automated deployment.
              </p>
              <p>
                I enjoy turning complex enterprise requirements into clean architecture and maintainable code. Having worked across corporate environments like PETRONAS Digital as well as co-founding Market Bangla, I bridge technical execution with business strategy.
              </p>
              <p>
                I thrive in international Agile teams, mentoring junior developers, establishing strict CI/CD quality gates (SonarCloud, Jest), and delivering resilient cloud systems that scale.
              </p>
            </FadeIn>
          </div>

          {/* Right Column: Profile Card (5 cols) */}
          <FadeIn direction="right" className="lg:col-span-5">
            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-850 shadow-lg">
              <CardContent className="p-6 sm:p-7 space-y-5">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                  Professional Profile
                </h3>

                <div className="space-y-4 text-sm">
                  {/* Location */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Based in Frankfurt am Main, Germany
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-300">
                        Hessen, Germany
                      </div>
                    </div>
                  </div>

                  {/* Master's Degree */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        M.Sc. High Integrity Systems
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-300">
                        Frankfurt University of Applied Sciences — Pursuing
                      </div>
                    </div>
                  </div>

                  {/* Bachelor's Degree */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        B.Sc. Computer Science & Engineering
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-300">
                        RUET — First Class
                      </div>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                      <Languages className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        English C1 <span className="mx-1 text-slate-400">|</span> German A2
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-300">
                        Fluent professional & conversational proficiency
                      </div>
                    </div>
                  </div>

                  {/* Relocation */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Open to relocation
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-300">
                        Available across Germany & EU
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}

