export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Shambala Enterprises",
  title: "Shambala Enterprises | Industrial Products & Services",
  description:
    "Industrial materials, micronutrients, microbial cultures, ETP/CPU inputs, and enriched compost production services. Shambala Enterprises, Kanegaon, Sangli, Maharashtra.",
  // Set the confirmed production origin and enable indexing before launch.
  siteUrl: "http://localhost:4321",
  indexable: false,
  language: "en-IN",
  locale: "en_IN",
  socialImage: "",
  cta: { label: "Discuss your requirements", href: "/contact/" },
  // The secondary header link remains optional for future business content.
  signIn: undefined as NavLink | undefined,
  contact: {
    enabled: false,
    action: "",
    method: "post",
    phones: [
      { label: "Business enquiries", number: "+919860182574", display: "+91 98601 82574" },
      { label: "Alternate business contact", number: "+919284458769", display: "+91 92844 58769" },
    ],
    address: {
      locality: "Kanegaon",
      taluka: "Walwa",
      district: "Sangli",
      region: "Maharashtra",
      postalCode: "415411",
      country: "India",
      countryCode: "IN",
    },
  },
  socials: [] as NavLink[],
};

export const navigation: NavLink[] = [
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/services/" },
  { label: "Our approach", href: "/approach/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNavigation: NavLink[] = [
  ...navigation.slice(0, 3),
  { label: "FAQ", href: "/#faq" },
  ...navigation.slice(3),
];
