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

export interface SkillGroup {
  id: "computational" | "wetlab" | "data" | "leadership";
  label: string;
  summary: string;
  skills: string[];
}

export const SKILLS_GROUPS: SkillGroup[] = [
  {
    id: "computational",
    label: "Computational Biophysics",
    summary:
      "In silico modeling of stress-responsive proteins, small-molecule interactions, and pharmacokinetic filtering.",
    skills: [
      "LLPS & Stress Granule Modeling",
      "IDR Sequence & Propensity Analysis",
      "Molecular Docking",
      "Molecular Dynamics (MD) Simulations",
      "ADMET Pharmacokinetics",
      "Kinase Inhibition Screening",
    ],
  },
  {
    id: "wetlab",
    label: "Wet Lab & Phenomics",
    summary:
      "Hands-on biochemical profiling and postharvest durability evaluation across multi-generational breeding populations.",
    skills: [
      "Lycopene Assay",
      "Vitamin C Assay",
      "Total Soluble Solids (°Brix)",
      "Ambient Postharvest Decay Kinetics",
      "Pedigree Line Evaluation (P -> F4)",
      "Floral Biodiversity Assessment",
    ],
  },
  {
    id: "data",
    label: "Data & Modeling",
    summary:
      "Quantitative modeling of trait trade-offs, cross-species comparative analysis, and literature synthesis.",
    skills: [
      "Machine Learning Trait Analysis",
      "Physiological Trade-off Modeling",
      "Cross-Species Crop Proteomics",
      "Pedigree Data Curation (460+ Records)",
      "Evidence & Rhizosphere Risk Synthesis",
    ],
  },
  {
    id: "leadership",
    label: "Scientific Leadership",
    summary:
      "Academic seminar organization, multi-chapter coordination, and interdisciplinary student outreach.",
    skills: [
      "Executive Chapter Operations (400+ Members)",
      "National Quality Board Coordination (16 Chapters)",
      "Technical Seminars & Student Outreach",
      "Peer-Reviewed Scientific Writing",
    ],
  },
];

export interface TextRun {
  text: string;
  italic?: boolean;
  bold?: boolean;
}

export interface ProjectItem {
  id: string;
  status: "active" | "completed";
  titleRuns: TextRun[];
  period: string;
  subtitle: string;
  descriptionRuns: TextRun[];
  methods: string[];
  organisms: string[];
  highlights: string[];
}

export const ACTIVE_PROJECTS: ProjectItem[] = [
  {
    id: "plant-stress-granules-llps",
    status: "active",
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
    methods: [
      "LLPS Phase-Behavior Modeling",
      "Comparative Crop Proteomics",
      "RNA-Binding Protein Profiling",
    ],
    organisms: ["Arabidopsis thaliana", "Oryza sativa", "Glycine max"],
    highlights: [
      "Examines rapid phase-separation switches across heat, drought, cold, salinity, and cytoplasmic acidification.",
      "Compares orthologous stress-responsive RNA-binding proteins from model and staple crop species.",
    ],
  },
  {
    id: "plant-metabolites-egfr-gbm",
    status: "active",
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
    methods: [
      "Virtual Phytochemical Screening",
      "Molecular Docking",
      "Molecular Dynamics (MD) Simulations",
    ],
    organisms: ["Medicinal Plant Metabolites", "Human EGFR Kinase"],
    highlights: [
      "Targets epidermal growth factor receptor (EGFR) kinase domains relevant to glioblastoma multiforme (GBM).",
      "Evaluates structural binding stability through docking followed by MD simulations.",
    ],
  },
];

export interface PublicationItem {
  id: string;
  venue: string;
  year: string;
  titleRuns: TextRun[];
  authors: TextRun[];
  doiUrl: string;
  doiLabel: string;
  apaCitation: string;
  bibtex: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "plos-one-2026-adenium",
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
    apaCitation:
      "Rahman, M. N., Hossin, A. Y., Talukder, S. M. I., Siddika, M. S., Harun-Ur-Rashid, M., Parveen, S., Islam, M. R., Hossain, M. Y., Ahmed, M., Dyuti, B. C., Tabassum, Z., & Kumer, A. (2026). Computational identification and evaluation of Adenium obesum phytochemicals as potential EGFR inhibitors for targeted therapy against non-small-cell lung cancer. PLoS ONE. https://doi.org/10.1371/journal.pone.0357096",
    bibtex: `@article{rahman2026adenium,
  title={Computational identification and evaluation of Adenium obesum phytochemicals as potential EGFR inhibitors for targeted therapy against non-small-cell lung cancer},
  author={Rahman, M. N. and Hossin, A. Y. and Talukder, Shahriar Mannan Imon and Siddika, M. S. and Harun-Ur-Rashid, M. and Parveen, S. and Islam, M. R. and Hossain, M. Y. and Ahmed, M. and Dyuti, B. C. and Tabassum, Z. and Kumer, A.},
  journal={PLoS ONE},
  year={2026},
  doi={10.1371/journal.pone.0357096}
}`,
  },
  {
    id: "jcleanwas-2026-microplastics",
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
    apaCitation:
      "Bala, S. K., Mahmud, M. N., Talukder, S. M. I., & Noboni, J. Z. (2026). Microplastics in agricultural soils: Emerging threats to crop safety and food security. Journal Clean WAS. https://doi.org/10.26480/jcleanwas.01.2026.09.15",
    bibtex: `@article{bala2026microplastics,
  title={Microplastics in agricultural soils: Emerging threats to crop safety and food security},
  author={Bala, S. K. and Mahmud, M. N. and Talukder, Shahriar Mannan Imon and Noboni, J. Z.},
  journal={Journal Clean WAS},
  year={2026},
  doi={10.26480/jcleanwas.01.2026.09.15}
}`,
  },
  {
    id: "ecology-journal-2024-bhawal",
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
    apaCitation:
      "Bala, S. K., Talukder, S. M. I., & Karim, M. A. (2024). Dynamics and threats to floral diversity in Bhawal National Park. Ecology Journal. https://doi.org/10.59619/ej.6.2.14",
    bibtex: `@article{bala2024bhawal,
  title={Dynamics and threats to floral diversity in Bhawal National Park},
  author={Bala, S. K. and Talukder, Shahriar Mannan Imon and Karim, M. A.},
  journal={Ecology Journal},
  year={2024},
  doi={10.59619/ej.6.2.14}
}`,
  },
];

export const PREVIOUS_PROJECTS: ProjectItem[] = [
  {
    id: "tomato-pedigree-phenomics",
    status: "completed",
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
    methods: [
      "Biochemical Assays (Lycopene, Vitamin C, °Brix)",
      "Postharvest Decay Kinetics",
      "Machine Learning Analysis",
    ],
    organisms: ["Solanum lycopersicum"],
    highlights: [
      "463 pedigree observations spanning five filial cohorts (P -> F4).",
      "Modeled physiological trade-offs between fruit expansion, nutrient retention, and ambient shelf life.",
    ],
  },
  {
    id: "brassica-juncea-kinase-inhibition",
    status: "completed",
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
    methods: [
      "Molecular Docking",
      "Explicit-Solvent MD Simulations",
      "Dual-Target Screening",
    ],
    organisms: ["Brassica juncea"],
    highlights: [
      "Evaluated secondary metabolites against both PARP1 and CK2α regulatory kinases.",
      "Validated complex stability in explicit-solvent molecular dynamics runs.",
    ],
  },
  {
    id: "adenium-obesum-egfr",
    status: "completed",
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
    methods: [
      "Molecular Docking",
      "ADMET Pharmacokinetics",
      "MD Simulations",
    ],
    organisms: ["Adenium obesum"],
    highlights: [
      "Assessed candidate phytochemicals across binding affinity and drug-likeness (ADMET) filters.",
      "Contributed to peer-reviewed publication in PLoS ONE (2026).",
    ],
  },
  {
    id: "microplastics-agricultural-soils",
    status: "completed",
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
    methods: [
      "Systematic Literature Synthesis",
      "Rhizosphere Impact Analysis",
      "Food Security Risk Review",
    ],
    organisms: ["Crop Root Zones", "Rhizosphere Microbiomes"],
    highlights: [
      "Mapped contamination pathways, physical root-zone barriers, and soil microbiome disruptions.",
      "Published in Journal Clean WAS (2026).",
    ],
  },
];
