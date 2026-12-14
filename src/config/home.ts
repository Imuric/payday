export const hero = {
  title: "Better inputs. Stronger outcomes.",
  lead: "Industrial materials and process inputs, alongside skilled support for enriched compost manufacturing. Shambala Enterprises brings over 25 years of experience to the work behind production.",
};

export const stats = [
  { value: "25+", label: "Years of experience" },
  { value: "2000s", label: "Our beginnings, in the early 2000s" },
  { value: "2", label: "Business areas: Products & Services" },
];

export const product = {
  title: "The right inputs for the work ahead.",
  subtitle: "A range built around industrial requirements.",
  tabs: [
    {
      icon: "receipt",
      title: "Mineral inputs",
      body: "Rock phosphate and bentonite powder for compost and granular organic fertiliser production.",
      panel: {
        label: "01 / MINERAL INPUTS",
        title: "A foundation for production.",
        body: "Pulverised mineral inputs supplied for organic fertiliser manufacturing. Discuss the grade and specification required for your production process.",
        points: ["Rock phosphate", "Bentonite powder"],
      },
    },
    {
      icon: "plus",
      title: "Micronutrient compounds",
      body: "A range of micronutrient compounds and enrichment inputs for factory requirements.",
      panel: {
        label: "02 / MICRONUTRIENT COMPOUNDS",
        title: "Enrichment starts with the inputs.",
        body: "Our range covers the compounds below. Share the required grade and specification when making an enquiry.",
        points: [
          "Zinc sulphate",
          "Ferrous sulphate",
          "Magnesium sulphate",
          "Copper sulphate",
          "Manganese sulphate",
          "Boron inputs, including borax powder",
          "Ammonium molybdate",
        ],
      },
    },
    {
      icon: "circle-check",
      title: "Microbial cultures",
      body: "Cultures for aerobic composting and ETP/CPU treatment applications.",
      panel: {
        label: "03 / MICROBIAL CULTURES",
        title: "Inputs for biological processes.",
        body: "Microbial cultures are available for composting and treatment applications. The intended application is identified separately for each requirement.",
        points: [
          "Microbial culture for aerobic composting",
          "Special microbial culture for sugar ETP aeration tanks",
          "Aerobic and anaerobic cultures for ETP plants",
          "Aerobic and anaerobic cultures for CPU plants",
        ],
      },
    },
    {
      icon: "landmark",
      title: "Process & factory supplies",
      body: "ETP process inputs and dry firewood, alongside our compost production range.",
      panel: {
        label: "04 / PROCESS & FACTORY SUPPLIES",
        title: "Support for factory requirements.",
        body: "Additional products cover sugar and distillery treatment processes and factory fuel requirements. Discuss the application and material specification when making an enquiry.",
        points: [
          "Biological micronutrient source for sugar and distillery ETP processes",
          "Bio-Tech ETP chemical",
          "Dry firewood",
        ],
      },
    },
  ],
};

export const bento = {
  title: "The people behind better production.",
  subtitle: "Services that put experience to work.",
  cards: [
    {
      id: "manpower",
      icon: "users",
      title: "Skilled manpower",
      body: "Skilled labour for the day-to-day work of enriched compost manufacturing, supporting the activities that keep production moving.",
      points: [
        "On-ground production teams",
        "Support for compost manufacturing",
        "Work aligned with production requirements",
      ],
    },
    {
      id: "supervision",
      icon: "eye",
      title: "Production supervision",
      body: "Qualified supervision with attention to the production process, moisture management, and the quality of the finished compost.",
      points: [
        "Qualified on-site supervision",
        "Attention to process and moisture",
        "A focus on product quality",
      ],
    },
    {
      id: "consultation",
      icon: "chart-column",
      title: "Technical consultation",
      body: "Practical consultation for enriched compost production, bringing material inputs and process requirements into one informed discussion.",
      points: [
        "Guidance on compost enrichment",
        "Discussion of material requirements",
        "Practical production-focused advice",
      ],
    },
  ],
};

export const global = {
  title: "More potential in every production cycle.",
  body: "Enriched compost production gives pressmud from sugar processing a further purpose. Our contribution connects the material inputs, people, and supervision involved in that process.",
  steps: [
    {
      number: "01",
      title: "Understand",
      body: "Discuss the factory's material and production requirements.",
    },
    {
      number: "02",
      title: "Enrich",
      body: "Support the addition of raw materials and micronutrient inputs to pressmud.",
    },
    {
      number: "03",
      title: "Manage",
      body: "Provide skilled manpower and supervision, with attention to moisture and process.",
    },
    {
      number: "04",
      title: "Improve",
      body: "Keep the focus on product quality and the production priorities agreed with the factory.",
    },
  ],
};

export const stories = {
  title: "Experience is our foundation.",
  subtitle: "Improvement is our direction.",
  items: [
    {
      title: "Quality",
      metric: "Every input matters.",
      text: "From material requirements to production supervision, quality remains central to our work.",
      tone: "dusk",
    },
    {
      title: "People",
      metric: "Capability on the ground.",
      text: "Skilled labour and qualified supervision bring practical experience to the manufacturing process.",
      tone: "ember",
    },
    {
      title: "Progress",
      metric: "A focus on better.",
      text: "We bring a long-term view to enriched compost production, with attention to the next improvement.",
      tone: "dusk",
    },
  ],
} as const;

export const faq = {
  title: "A few useful answers.",
  items: [
    {
      question: "What does Shambala Enterprises do?",
      answer:
        "Our Products range covers mineral inputs, micronutrient compounds, microbial cultures, ETP/CPU process inputs, and factory supplies. Our Services provide skilled manpower, production supervision, and technical consultation for enriched compost manufacturing.",
    },
    {
      question: "What is enriched compost?",
      answer:
        "In this production context, pressmud from sugar processing is enriched with material and micronutrient inputs. Moisture management and supervision form part of the manufacturing process.",
    },
    {
      question: "What services are available?",
      answer:
        "Our services cover skilled labour for compost manufacturing, qualified production supervision, and consultation on the enriched compost production process.",
    },
    {
      question: "Where is the company based?",
      answer:
        "Shambala Enterprises is based at Kanegaon, Taluka Walwa, District Sangli, Maharashtra 415411. Call the business numbers listed on the Contact page to discuss your requirements.",
    },
    {
      question: "How much experience does the company have?",
      answer:
        "The company began in the early 2000s and has more than 25 years of experience. It is owned by Balaso S. Patil.",
    },
  ],
};

export const closing = {
  title: "Bring your next production requirement to the right conversation.",
};

// Retained interfaces for unused template components. They are not rendered by the business pages.
export type CompanyName = string;
export const companies: CompanyName[] = [];
export interface Plan {
  name: string;
  monthly: number | null;
  yearly: number | null;
  body: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
}
export const pricing = { title: "", subtitle: "", plans: [] as Plan[] };
export const security = {
  title: "Quality in focus",
  body: "Production support with attention to the agreed process and product quality.",
  points: [
    "Skilled manpower",
    "Qualified supervision",
    "Process attention",
    "Practical consultation",
  ],
};
