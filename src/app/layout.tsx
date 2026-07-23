import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://arfathossain.dev";
const siteTitle = "Arfat Hossain | Senior Software Engineer & Full Stack Developer";
const siteDescription =
  "Portfolio of Arfat Hossain, Germany-based Senior Software Engineer and Full Stack Developer building secure enterprise systems, cloud applications, e-commerce platforms, and AI tools.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Arfat Hossain",
  },
  description: siteDescription,
  keywords: [
    "Arfat Hossain",
    "Full Stack Software Engineer",
    "Senior Software Engineer",
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "Frankfurt",
    "Germany",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "AWS",
    "PETRONAS",
  ],
  authors: [{ name: "Arfat Hossain" }],
  creator: "Arfat Hossain",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Arfat Hossain Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Arfat Hossain portfolio social preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon",
    apple: "/icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        suppressHydrationWarning
        className="font-sans bg-navy-900 text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-300"
      >
        {children}
      </body>
    </html>
  );
}
