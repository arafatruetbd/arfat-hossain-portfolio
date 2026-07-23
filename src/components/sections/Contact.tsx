"use client";

import React, { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button, buttonStyles } from "@/components/ui/button";
import { Mail, Linkedin, MapPin, CheckCircle2, Compass, Send } from "lucide-react";

export function Contact() {
  const [emailSent, setEmailSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company_url: "",
  });
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const emailHref =
    "mailto:arafat.ruet.bd@gmail.com?subject=Software%20Engineering%20Opportunity&body=Hello%20Arfat%2C%0D%0A%0D%0AI%20would%20like%20to%20connect%20about%20";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setFormError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (res.ok && result?.success) {
        setEmailSent(true);
        setFormData({ name: "", email: "", message: "", company_url: "" });
        return;
      }

      setFormError(
        result?.error ||
          "Your message could not be sent. Please try again or use the direct email button."
      );
    } catch {
      setFormError(
        "Email delivery is temporarily unavailable. Please try again or use the direct email button."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-navy-900 text-white relative overflow-hidden bg-grid-pattern">
      <div className="emerald-glow top-0 right-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dark Call To Action Box */}
        <FadeIn className="rounded-3xl bg-navy-900 border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
                GET IN TOUCH
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-tight">
                Let&apos;s build something{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  dependable.
                </span>
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-[1.65] max-w-[65ch]">
                I&apos;m interested in software engineering opportunities where product thinking, secure architecture, and strong execution matter.
              </p>

              {/* Status details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-slate-200 pt-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>arafat.ruet.bd@gmail.com</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>Frankfurt am Main, Germany</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Available to start immediately</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <span>Open to relocation</span>
                </div>
              </div>

              {/* Quick CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={emailHref}
                  aria-label="Send an email to Arfat Hossain at arafat.ruet.bd@gmail.com"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 text-base font-semibold text-slate-950 shadow-lg shadow-emerald transition-all duration-200 hover:bg-emerald-400 hover:shadow-emerald/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" /> Send an Email
                </a>
                <a
                  href="https://www.linkedin.com/in/arfat-hossain-de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "outline",
                    size: "lg",
                    className: "gap-2 text-base font-semibold",
                  })}
                >
                  <Linkedin className="w-4 h-4 text-blue-400" /> Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Right: Quick Direct Contact Form (5 cols) */}
            <div className="lg:col-span-5 bg-navy-950 p-6 sm:p-8 rounded-2xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-2">Quick Message</h3>
              <p className="mb-4 text-xs font-medium text-slate-300">
                All visible fields are required.
              </p>

              {emailSent ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Message sent successfully! I will reply shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
                  <div className="sr-only" role="status" aria-live="polite">
                    {loading ? "Sending your message." : ""}
                  </div>
                  <div
                    className="absolute -left-[10000px] h-px w-px overflow-hidden opacity-0 pointer-events-none"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-fax99">Fax</label>
                    <input
                      id="contact-fax99"
                      name="company_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      value={formData.company_url}
                      onChange={(e) => setFormData({ ...formData, company_url: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-200 mb-1.5">
                      Your Name <span className="text-emerald-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      aria-describedby="contact-required-note"
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-navy-900 border border-slate-700/80 text-white text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-200 mb-1.5">
                      Your Email <span className="text-emerald-400" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      aria-describedby="contact-required-note"
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-navy-900 border border-slate-700/80 text-white text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-200 mb-1.5">
                      Message <span className="text-emerald-400" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      minLength={10}
                      maxLength={5000}
                      placeholder="Hello Arfat, we are looking for a Senior Software Engineer..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      aria-describedby="contact-required-note"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-navy-900 border border-slate-700/80 text-white text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <p id="contact-required-note" className="sr-only">
                    Required field.
                  </p>

                  {formError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm font-medium text-red-300"
                    >
                      {formError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    aria-busy={loading}
                    className="w-full gap-2 text-base font-semibold"
                  >
                    {loading ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
