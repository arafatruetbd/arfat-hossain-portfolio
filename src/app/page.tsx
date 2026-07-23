import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Skills } from "@/components/sections/Skills";
import { Recognition } from "@/components/sections/Recognition";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://arfathossain.dev/#person",
      name: "Arfat Hossain",
      url: "https://arfathossain.dev",
      jobTitle: "Senior Software Engineer",
      sameAs: [
        "https://www.linkedin.com/in/arfat-hossain-de/",
        "https://github.com/arafatruetbd",
        "https://gitlab.com/arafat.ruet.bd",
        "https://dev.to/arafatruetbd",
        "https://www.researchgate.net/profile/Arfat-Hossain",
      ],
      knowsAbout: [
        "Full Stack Software Engineering",
        "Frontend Engineering",
        "Backend Engineering",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "AWS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://arfathossain.dev/#website",
      url: "https://arfathossain.dev",
      name: "Arfat Hossain Portfolio",
      inLanguage: "en",
      publisher: {
        "@id": "https://arfathossain.dev/#person",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-navy-900 text-slate-100 flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <div className="flex min-h-[100svh] flex-col justify-between bg-navy-950">
          <Hero />
          <TrustStrip />
        </div>
        <About />
        <Experience />
        <FeaturedProjects />
        <Skills />
        <Recognition />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
