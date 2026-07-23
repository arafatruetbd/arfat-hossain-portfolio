import { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "patricius",
    company: "Patricius IT",
    role: "Senior Software Engineer",
    assignment: "Client assignment: PETRONAS Digital Sdn. Bhd.",
    period: "July 2022 – December 2024",
    location: "Remote assignment · Kuala Lumpur, Malaysia",
    isRemote: true,
    summary:
      "Built and maintained enterprise full-stack applications for PETRONAS Digital across frontend development, backend services, cloud infrastructure, databases, automated testing, security, and Agile delivery.",
    highlights: [
      "**Built reusable React and TypeScript components** aligned with PETRONAS’ internal design system.",
      "**Developed backend services** using NestJS, GraphQL, AWS Lambda, JavaScript, and Python.",
      "**Designed PostgreSQL schemas** with Drizzle ORM and SQL, and implemented AWS S3, SQS, and SNS workflows through the Serverless Framework.",
      "**Maintained more than 75% automated test coverage**, passed SonarCloud quality gates, resolved VAWA security findings, and supported Agile collaboration and developer mentorship.",
    ],
    techStack: [
      "React",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "PostgreSQL",
      "Drizzle ORM",
      "AWS",
      "Jest",
    ],
    relatedProjects: [
      "E-Invoice",
      "PACES",
      "Digital Academy",
      "Falcon",
      "STEAR",
    ],
  },
  {
    id: "marketbangla",
    company: "Market Bangla Limited",
    role: "Full Stack Developer → CTO & Co-founder — Part-time",
    period: "November 2020 – Present",
    location: "Dhaka, Bangladesh",
    isRemote: false,
    progression: [
      {
        role: "CTO & Co-founder — Part-time",
        period: "March 2022 – Present",
      },
      {
        role: "Full Stack Developer",
        period: "November 2020 – February 2022",
      },
    ],
    summary:
      "Led the end-to-end development of MarketBangla.com and later progressed from Full Stack Developer to CTO and Co-founder, overseeing technical strategy, architecture, product improvements, and developer mentorship.",
    highlights: [
      "**Led development of the Next.js and React storefront**, internal CMS, backend APIs, PostgreSQL database, and cloud infrastructure.",
      "**Built RESTful APIs** with HapiJS and integrated SSLCommerz and bKash payment gateways.",
      "**Developed inventory and account modules** and migrated product search from Algolia to MeiliSearch.",
      "**Established GitLab CI/CD deployment workflows** on AWS and now guides architecture, technical strategy, and developers.",
    ],
    techStack: [
      "Next.js",
      "React",
      "HapiJS",
      "PostgreSQL",
      "MeiliSearch",
      "AWS",
      "GitLab CI/CD",
      "Payments",
    ],
    relatedSystems: [
      "Storefront",
      "CMS",
      "Backend APIs",
      "Inventory",
      "Payments",
    ],
  },
];
