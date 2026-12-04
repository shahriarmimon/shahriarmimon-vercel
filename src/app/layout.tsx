import type { Metadata } from "next";
import {
  Newsreader,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/profile";
import { ScienceBackdrop } from "@/components/ScienceBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shahriarmimon-ten.vercel.app"),
  title: {
    default: `${SITE_CONFIG.fullName} | Academic Portfolio`,
    template: `%s | ${SITE_CONFIG.fullName}`,
  },
  description:
    "Official academic website of Shahriar Mannan Imon Talukder (Shahriar Mannan Imon). Researching plant stress biophysics, biomolecular condensates (LLPS), plant-microbe interactions, and crop genetics.",
  keywords: [
    "Shahriar Mannan Imon Talukder",
    "Shahriar Mannan Imon",
    "S. M. I. Talukder",
    "Plant Stress Biophysics",
    "Biomolecular Condensates",
    "LLPS",
    "IUBAT",
    "Sher-e-Bangla Agricultural University",
    "Plant Biology",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: SITE_CONFIG.googleVerification,
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "profile",
    title: `${SITE_CONFIG.fullName} | Academic Portfolio`,
    description: SITE_CONFIG.tagline,
    url: "https://shahriarmimon-ten.vercel.app",
    images: [
      {
        url: "/images/profile.png",
        width: 800,
        height: 800,
        alt: SITE_CONFIG.fullName,
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.fullName,
  alternateName: SITE_CONFIG.alternateNames,
  url: "https://shahriarmimon-ten.vercel.app/",
  image: "https://shahriarmimon-ten.vercel.app/images/profile.png",
  email: `mailto:${SITE_CONFIG.email}`,
  jobTitle: "Agricultural & Plant Biophysics Researcher",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "International University of Business Agriculture and Technology (IUBAT)",
  },
  sameAs: [
    SITE_CONFIG.scholarUrl,
    SITE_CONFIG.orcidUrl,
    SITE_CONFIG.linkedinUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScienceBackdrop />
        <Navbar />
        <main className="relative z-10 mx-auto w-full max-w-[820px] flex-1 px-5 py-10 md:px-6 md:py-14">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
