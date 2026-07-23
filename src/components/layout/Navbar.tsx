"use client";

import React, { useState, useEffect, useId } from "react";
import { Moon, Sun, Download, Menu, X } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type ThemeMode = "dark" | "light";

const applyTheme = (theme: ThemeMode) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.dataset.theme = theme;
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const initialTheme: ThemeMode = savedTheme === "light" ? "light" : "dark";

    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = isDark ? "light" : "dark";

    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Recognition", href: "#recognition" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isDark
          ? isScrolled
            ? "bg-navy-950/95 backdrop-blur-md border-b border-slate-800/90 shadow-xl py-3"
            : "bg-navy-950/80 backdrop-blur-sm py-4"
          : isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-lg py-3"
            : "bg-white/85 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Brand Monogram & Name */}
          <a
            href="#"
            className="flex items-center gap-3 rounded-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            <div className="w-10 h-10 rounded-lg bg-navy-800 border border-slate-700/80 flex items-center justify-center font-mono font-bold text-emerald-400 group-hover:border-emerald-500/50 transition-colors shadow-sm">
              AH
            </div>
            <span
              className={`font-bold text-lg tracking-tight group-hover:text-emerald-400 transition-colors ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Arfat Hossain
            </span>
          </a>

          {/* Desktop Right Nav Links */}
          <nav className="hidden xl:flex items-center space-x-7" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`inline-flex min-h-11 items-center rounded-md text-sm font-medium hover:text-emerald-400 transition-colors ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Theme Toggle Switch */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              aria-pressed={!isDark}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-all ${
                isDark
                  ? "bg-navy-800 border-slate-700/70 text-slate-300 hover:text-white hover:border-slate-600"
                  : "bg-white border-slate-200 text-slate-700 shadow-sm hover:text-slate-950 hover:border-slate-300"
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-emerald-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-300" />
              )}
            </button>

            {/* Download Resume Button */}
            <a
              href="/resume/Resume_ArfatHossain.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "sm", className: "gap-2" })}
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              aria-pressed={!isDark}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border ${
                isDark
                  ? "bg-navy-800 border-slate-700 text-slate-300"
                  : "bg-white border-slate-200 text-slate-700 shadow-sm"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4 text-emerald-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuId}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 border border-slate-700 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            id={mobileMenuId}
            className={`xl:hidden mt-4 pb-4 pt-2 border-t flex flex-col space-y-3 ${
              isDark ? "border-slate-800" : "border-slate-200"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`inline-flex min-h-11 items-center rounded-md text-sm font-medium hover:text-emerald-400 py-1 ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume/Resume_ArfatHossain.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "sm", className: "w-full gap-2" })}
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
