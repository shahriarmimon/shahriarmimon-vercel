import type { Metadata } from "next";
import {
  Newsreader,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import {
  ACTIVE_PROJECTS,
  PREVIOUS_PROJECTS,
  PUBLICATIONS,
  SITE_CONFIG,
} from "@/data/profile";
import { getAllPosts } from "@/lib/blog";
import { ScienceBackdrop } from "@/components/ScienceBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import type { SearchItem } from "@/components/CommandPalette";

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

function buildSearchItems(): SearchItem[] {
  const posts = getAllPosts();

  const pageItems: SearchItem[] = [
    {
      id: "page-home",
      title: "Home",
      subtitle: "Profile overview, LLPS simulator, research interests, awards",
      category: "Pages",
      href: "/",
    },
    {
      id: "page-about",
      title: "About Me",
      subtitle: "Education (IUBAT), SAU internship, IEEE EMBS, IAAS Bangladesh",
      category: "Pages",
      href: "/about",
      keywords: "toolkit skills education leadership",
    },
    {
      id: "page-research",
      title: "Research",
      subtitle: "Active projects, publications, and completed investigations",
      category: "Pages",
      href: "/research",
    },
    {
      id: "page-blog",
      title: "Blog",
      subtitle: "Essays and notes on plant biophysics and crop genetics",
      category: "Pages",
      href: "/blog",
    },
    {
      id: "page-contact",
      title: "Contact & CV",
      subtitle: SITE_CONFIG.email,
      category: "Pages",
      href: "/contact",
    },
  ];

  const projectItems: SearchItem[] = [
    ...ACTIVE_PROJECTS,
    ...PREVIOUS_PROJECTS,
  ].map((p) => ({
    id: `proj-${p.id}`,
    title: p.titleRuns.map((r) => r.text).join(""),
    subtitle: `${p.subtitle} (${p.period})`,
    category: "Projects" as const,
    href: "/research",
    keywords: [...p.methods, ...p.organisms].join(" "),
  }));

  const publicationItems: SearchItem[] = PUBLICATIONS.map((pub) => ({
    id: `pub-${pub.id}`,
    title: pub.titleRuns.map((r) => r.text).join(""),
    subtitle: `${pub.venue} (${pub.year}) · DOI ${pub.doiLabel}`,
    category: "Publications" as const,
    href: "/research",
    keywords: pub.authors.map((a) => a.text).join(""),
  }));

  const blogItems: SearchItem[] = posts.map((post) => ({
    id: `post-${post.slug}`,
    title: post.title,
    subtitle: `${post.category} · ${post.readingTime} min read`,
    category: "Blog" as const,
    href: `/blog/${encodeURIComponent(post.slug)}`,
    keywords: `${post.summary} ${post.tags.join(" ")}`,
  }));

  const actionItems: SearchItem[] = [
    {
      id: "action-copy-email",
      title: "Copy Email Address",
      subtitle: SITE_CONFIG.email,
      category: "Quick Actions",
      action: "copy-email",
    },
    {
      id: "action-request-cv",
      title: "Request Curriculum Vitae (Email)",
      subtitle: "Opens pre-filled CV request email",
      category: "Quick Actions",
      href: SITE_CONFIG.cvMailto,
    },
    {
      id: "action-scholar",
      title: "Open Google Scholar Profile",
      subtitle: "scholar.google.com",
      category: "Quick Actions",
      href: SITE_CONFIG.scholarUrl,
      external: true,
    },
    {
      id: "action-orcid",
      title: "Open ORCID Record",
      subtitle: SITE_CONFIG.orcidId,
      category: "Quick Actions",
      href: SITE_CONFIG.orcidUrl,
      external: true,
    },
    {
      id: "action-linkedin",
      title: "Open LinkedIn Profile",
      subtitle: SITE_CONFIG.linkedinHandle,
      category: "Quick Actions",
      href: SITE_CONFIG.linkedinUrl,
      external: true,
    },
  ];

  return [
    ...pageItems,
    ...projectItems,
    ...publicationItems,
    ...blogItems,
    ...actionItems,
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchItems = buildSearchItems();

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
        <MotionProvider searchItems={searchItems}>
          <ScienceBackdrop />
          <Navbar />
          <main className="relative z-10 mx-auto w-full max-w-[820px] flex-1 px-5 py-10 md:px-6 md:py-14">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
