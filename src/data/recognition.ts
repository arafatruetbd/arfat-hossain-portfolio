import { RecognitionItem } from "@/types";

export const recognitions: RecognitionItem[] = [
  {
    id: "petronas-recognition",
    evidenceType: "Team Recognition",
    title: "PETRONAS Focused Recognition",
    issuer: "PETRONAS",
    date: "19 September 2024",
    context: "e-Invoice Project Team",
    summary:
      "Recognized as part of the PETRONAS e-Invoice project team for contributing to a stable, robust, and fit-for-purpose solution that met planned milestones ahead of schedule under significant delivery pressure.",
    statusLabel: "Redacted for Privacy",
    thumbnailUrl: "/documents/thumbnails/petronas-recognition.webp",
    actionLabel: "View team recognition",
    documents: [
      {
        label: "PETRONAS",
        url: "/documents/evidence/PETRONAS_Focused_Recognition_Public.pdf",
      },
    ],
  },
  {
    id: "professional-experience-evidence",
    evidenceType: "Employer-issued Evidence",
    title: "Professional Experience Evidence",
    issuer: "Employer-issued experience certificates",
    date: "Two employment records",
    summary:
      "Employment and career progression supported by employer-issued experience certificates.",
    statusLabel: "Redacted for Privacy",
    thumbnailUrl: "/documents/thumbnails/employment-evidence.webp",
    records: [
      {
        company: "Patricius IT",
        role: "Senior Software Engineer",
        period: "July 2022 - December 2024",
        detail: "Client assignment: PETRONAS Digital Sdn. Bhd.",
      },
      {
        company: "Market Bangla Limited",
        role: "Full Stack Developer → CTO & Co-founder",
        period: "November 2020 - Present",
        detail: "Current contribution: Part-time",
      },
    ],
    actionLabel: "View employment evidence",
    documents: [
      {
        label: "Patricius IT",
        url: "/documents/certificates/Patricius_IT_Experience_Certificate_Redacted.pdf",
      },
      {
        label: "Market Bangla",
        url: "/documents/certificates/MarketBangla_Experience_Certificate_Redacted.pdf",
      },
    ],
  },
  {
    id: "redux-achievement",
    evidenceType: "Course Achievement",
    title: "Think in a Redux Way",
    issuer: "Learn with Sumit",
    date: "Issued April 2023",
    summary:
      "Completed advanced Redux training covering Redux Toolkit, RTK Query, caching, performance optimization, and React integration, earning more than 99% marks and ranking among the course's top participants.",
    badge: "Top Performance · 99%+",
    statusLabel: "Credential Available",
    thumbnailUrl: "/documents/thumbnails/redux-achievement.webp",
    actionLabel: "View credential",
    documents: [
      {
        label: "Think in a Redux Way",
        url: "/documents/evidence/Think_in_a_Redux_Way_Public.pdf",
      },
    ],
    verificationUrl:
      "https://learnwithsumit.com/certificates/verify/LWSCTXN-DH82T8TV",
  },
];
