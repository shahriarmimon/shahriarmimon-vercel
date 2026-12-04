export const SITE_CONFIG = {
  fullName: "Shahriar Mannan Imon Talukder",
  shortName: "Shahriar Mannan Imon",
  alternateNames: ["Shahriar Mannan Imon", "S. M. I. Talukder"],
  tagline: "Plant Stress Biophysics, Biomolecular Condensates & Crop Genetics",
  location: "Dhaka, Bangladesh",
  email: "shahriarmannanimon@gmail.com",
  cvMailto:
    "mailto:shahriarmannanimon@gmail.com?subject=CV%20Request%20-%20Shahriar%20Mannan%20Imon%20Talukder&body=Dear%20Shahriar%2C%0A%0AI%20would%20like%20to%20request%20an%20updated%20copy%20of%20your%20Curriculum%20Vitae.%0A%0ABest%20regards%2C",
  scholarUrl: "https://scholar.google.com/citations?user=CpcMPwgAAAAJ&hl=en",
  orcidUrl: "https://orcid.org/0009-0002-5634-5908",
  orcidId: "0009-0002-5634-5908",
  linkedinUrl: "https://www.linkedin.com/in/shahriarmimon/",
  linkedinHandle: "linkedin.com/in/shahriarmimon",
  googleVerification: "oY-C24sM8zx61IRGM-REgTqrisgOfqAAWAs-rDPSShs",
};

export const ABOUT_SUMMARY = {
  paragraphs: [
    "I hold a B.Sc. in Agriculture from the International University of Business Agriculture and Technology (IUBAT) in Dhaka, Bangladesh. Throughout my undergraduate studies, I was actively engaged in both computational and laboratory research.",
    "At IUBAT, my work focused on computational plant biophysics, studying how stress-responsive proteins form biomolecular condensates under heat, drought, and salinity in crops like rice and soybean. Later, as a research intern at Sher-e-Bangla Agricultural University (SAU), I evaluated multi-generational tomato breeding lines, analyzing fruit quality, postharvest shelf life, and trait trade-offs.",
  ],
  vision:
    "I plan to investigate how plants sense abiotic stress, translate those signals inside the cell, and take protective action. I am also keen to explore plant-microbe and plant-environment interactions, aiming to understand how these dynamics can be harnessed to develop climate-resilient crops.",
};

export interface ResearchInterest {
  id: "stress" | "condensates" | "microbe" | "breeding";
  title: string;
  description: string;
}

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: "stress",
    title: "Abiotic Stress Sensing & Signaling",
    description:
      "How plants perceive temperature extremes, drought, and salinity and translate signals at the cellular level.",
  },
  {
    id: "condensates",
    title: "Biomolecular Condensates (LLPS)",
    description:
      "Phase separation of stress-responsive RNA-binding proteins into stress granules during environmental shock.",
  },
  {
    id: "microbe",
    title: "Plant-Microbe & Environment",
    description:
      "Rhizosphere and phyllosphere interactions that modulate stress tolerance and plant adaptation.",
  },
  {
    id: "breeding",
    title: "Crop Breeding & Postharvest Quality",
    description:
      "Multi-generational trait selection, biochemical quality retention, and ambient storage durability.",
  },
];

export interface AwardSlide {
  title: string;
  year: string;
  description: string;
  image: string;
  alt: string;
}

export const AWARDS: AwardSlide[] = [
  {
    title: "Prayash Syngenta Scholarship",
    year: "2025",
    description:
      "Awarded by Syngenta Bangladesh & The Daily Star to outstanding agriculture students across 27 universities in Bangladesh.",
    image: "/images/awards/prayash-syngenta-2025.jpg",
    alt: "Prayash Syngenta Scholarship 2025",
  },
  {
    title: "Champion, Farm Mechanization Idea Competition",
    year: "2025",
    description:
      'Awarded 1st place by the Bangladesh Agricultural Research Institute (BARI, FMPE Division) for the project "Agri-Preservative Hub".',
    image: "/images/awards/farm-mechanization-2025.jpg",
    alt: "Champion, Farm Mechanization Idea Competition 2025",
  },
  {
    title: "Academic Excellence Scholarship",
    year: "2026",
    description:
      "Merit-based full tuition waiver awarded at IUBAT Scholars' Day for consecutive perfect semester performance.",
    image: "/images/awards/academic-excellence-2026.jpg",
    alt: "Academic Excellence Scholarship 2026",
  },
  {
    title: "Academic Excellence Award",
    year: "2024",
    description:
      "Merit-based recognition honoring top academic standing at IUBAT Scholars' Day 2024.",
    image: "/images/awards/aea-2024.jpg",
    alt: "Academic Excellence Award 2024",
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Agriculture (Honours)",
    period: "2022 - 2026",
    institution:
      "International University of Business Agriculture and Technology (IUBAT)",
    location: "Dhaka, Bangladesh",
    logo: "/images/iubat-logo.png",
    logoAlt: "IUBAT Logo",
    details: ["Total Credits: 156", "Medium of Instruction: English"],
  },
];

export const RESEARCH_EXPERIENCE = [
  {
    role: "Research Intern",
    period: "June 2026 - October 2026",
    department: "Department of Genetics & Plant Breeding",
    institution: "Sher-e-Bangla Agricultural University (SAU)",
    logo: "/images/sau-logo.png",
    logoAlt: "Sher-e-Bangla Agricultural University Logo",
    bullets: [
      "Evaluated multi-generational tomato breeding lines (P -> F4), conducting laboratory assays for lycopene, vitamin C, total soluble solids (°Brix), and ambient postharvest shelf life.",
      "Modeled physiological trade-offs between fruit expansion and biochemical quality retention across 463 pedigree observations to identify resilient lines.",
    ],
  },
];

export const ORGANIZATIONS = [
  {
    role: "Vice-Chairman",
    period: "July 2026 - Present",
    organization: "IEEE EMBS IUBAT Student Branch Chapter",
    logo: "/images/ieee-embs-logo.jpg",
    logoAlt: "IEEE EMBS IUBAT Logo",
    bullets: [
      "Leading student outreach and technical seminars at the intersection of biological sciences, biomedical technology, and computational analytics.",
    ],
  },
  {
    role: "Local Director",
    period: "November 2025 - October 2026",
    organization: "IAAS Bangladesh IUBAT",
    logo: "/images/iaas-logo.png",
    logoAlt: "IAAS Bangladesh Logo",
    bullets: [
      "Managed chapter operations, leading a 7-member executive committee, 35 coordinators, and 400+ student members.",
      "Organized university-wide academic seminars on plant environmental perception and sustainable agriculture.",
    ],
  },
  {
    role: "National Operational Officer",
    period: "January 2025 - December 2025",
    organization: "IAAS Bangladesh (National Committee)",
    logo: "/images/iaas-logo.png",
    logoAlt: "IAAS Bangladesh Logo",
    bullets: [
      "Coordinated operational reporting and quality control across 16 university-level chapters nationwide on the National Director's Quality Board.",
    ],
  },
];

export interface TextRun {
  text: string;
  italic?: boolean;
  bold?: boolean;
}

export interface ProjectItem {
  titleRuns: TextRun[];
  period: string;
  subtitle: string;
  descriptionRuns: TextRun[];
}

export const ACTIVE_PROJECTS: ProjectItem[] = [
  {
    titleRuns: [
      { text: "Plant Stress Granules & Biomolecular Condensates (LLPS)" },
    ],
    period: "Ongoing",
    subtitle: "Computational Plant Biophysics · IUBAT",
    descriptionRuns: [
      {
        text: "Computational modeling of stress-responsive RNA-binding proteins across ",
      },
      { text: "Arabidopsis thaliana", italic: true },
      { text: ", rice (" },
      { text: "Oryza sativa", italic: true },
      { text: "), and soybean (" },
      { text: "Glycine max", italic: true },
      {
        text: "). Investigating how environmental shocks (heat, drought, cold, salinity, and cytoplasmic acidification) trigger liquid-liquid phase separation (LLPS) to assemble stress granules as rapid cellular defense switches.",
      },
    ],
  },
  {
    titleRuns: [
      {
        text: "Identification of Plant Secondary Metabolites for EGFR Inhibition in Glioblastoma (GBM)",
      },
    ],
    period: "Ongoing",
    subtitle: "Computational Structural Biology & Drug Discovery",
    descriptionRuns: [
      {
        text: "Screening plant-derived bioactive secondary metabolites to identify novel epidermal growth factor receptor (EGFR) kinase inhibitors for glioblastoma multiforme (GBM) using molecular docking and molecular dynamics (MD) simulations.",
      },
    ],
  },
];

export interface PublicationItem {
  venue: string;
  year: string;
  titleRuns: TextRun[];
  authors: TextRun[];
  doiUrl: string;
  doiLabel: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    venue: "PLoS ONE",
    year: "2026",
    titleRuns: [
      { text: "Computational identification and evaluation of " },
      { text: "Adenium obesum", italic: true },
      {
        text: " phytochemicals as potential EGFR inhibitors for targeted therapy against non-small-cell lung cancer",
      },
    ],
    authors: [
      { text: "M. N. Rahman, A. Y. Hossin, " },
      { text: "Shahriar Mannan Imon Talukder", bold: true },
      {
        text: ", M. S. Siddika, M. Harun-Ur-Rashid, S. Parveen, M. R. Islam, M. Y. Hossain, M. Ahmed, B. C. Dyuti, Z. Tabassum, & A. Kumer",
      },
    ],
    doiUrl: "https://doi.org/10.1371/journal.pone.0357096",
    doiLabel: "10.1371/journal.pone.0357096",
  },
  {
    venue: "Journal Clean WAS",
    year: "2026",
    titleRuns: [
      {
        text: "Microplastics in agricultural soils: Emerging threats to crop safety and food security",
      },
    ],
    authors: [
      { text: "S. K. Bala, M. N. Mahmud, " },
      { text: "Shahriar Mannan Imon Talukder", bold: true },
      { text: ", & J. Z. Noboni" },
    ],
    doiUrl: "https://doi.org/10.26480/jcleanwas.01.2026.09.15",
    doiLabel: "10.26480/jcleanwas.01.2026.09.15",
  },
  {
    venue: "Ecology Journal",
    year: "2024",
    titleRuns: [
      { text: "Dynamics and threats to floral diversity in Bhawal National Park" },
    ],
    authors: [
      { text: "S. K. Bala, " },
      { text: "Shahriar Mannan Imon Talukder", bold: true },
      { text: ", & M. A. Karim" },
    ],
    doiUrl: "https://doi.org/10.59619/ej.6.2.14",
    doiLabel: "10.59619/ej.6.2.14",
  },
];

export const PREVIOUS_PROJECTS: ProjectItem[] = [
  {
    titleRuns: [
      { text: "Tomato Pedigree Phenomics & Postharvest Durability" },
    ],
    period: "2026",
    subtitle: "Sher-e-Bangla Agricultural University (SAU)",
    descriptionRuns: [
      {
        text: "Evaluated 463 pedigree observations across five filial cohorts (P -> F4) in tomato (",
      },
      { text: "Solanum lycopersicum", italic: true },
      {
        text: "). Conducted laboratory assays for lycopene, vitamin C, total soluble solids (°Brix), and ambient postharvest decay kinetics alongside machine learning analysis to identify resilient, high-quality breeding lines.",
      },
    ],
  },
  {
    titleRuns: [
      { text: "Dual-Target Kinase Inhibition by " },
      { text: "Brassica juncea", italic: true },
      { text: " Phytochemicals" },
    ],
    period: "2025 - 2026",
    subtitle: "IUBAT",
    descriptionRuns: [
      {
        text: "Computational evaluation of secondary metabolites derived from Indian mustard (",
      },
      { text: "Brassica juncea", italic: true },
      {
        text: ") against PARP1 and CK2α regulatory kinases using molecular docking and explicit-solvent molecular dynamics simulations.",
      },
    ],
  },
  {
    titleRuns: [
      { text: "Adenium obesum", italic: true },
      { text: " Phytochemicals as EGFR Inhibitors" },
    ],
    period: "2025 - 2026",
    subtitle: "IUBAT",
    descriptionRuns: [
      {
        text: "Profiled and screened botanical secondary metabolites from ",
      },
      { text: "Adenium obesum", italic: true },
      {
        text: " against EGFR kinase domains through molecular docking, ADMET pharmacokinetics, and molecular dynamics simulations.",
      },
    ],
  },
  {
    titleRuns: [
      { text: "Microplastics in Agricultural Soils & Crop Safety" },
    ],
    period: "2025 - 2026",
    subtitle: "IUBAT",
    descriptionRuns: [
      {
        text: "Synthesized evidence on microplastic contamination pathways in agricultural soils, evaluating physical barriers in crop root zones, impacts on rhizosphere microbiomes, and risks to sustainable food security.",
      },
    ],
  },
];
