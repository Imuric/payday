import { siteConfig } from "@/config/site";

const { address, phones } = siteConfig.contact;

export const contact = {
  title: "Let's discuss what comes next.",
  lead: "Talk to Shambala Enterprises about industrial materials, micronutrient compounds, microbial cultures, process inputs, or skilled support for enriched compost production.",
  topics: [
    { value: "products", label: "enquire about products" },
    { value: "manpower", label: "discuss skilled manpower" },
    { value: "supervision", label: "discuss production supervision" },
    { value: "consultation", label: "request a consultation" },
  ],
  messageLabel: "Tell us about your requirement",
  messagePlaceholder:
    "Your factory location, material requirements, production scope, and preferred timeline.",
  routesTitle: "Business enquiries",
  routes: phones.map((phone) => ({
    label: phone.label,
    value: phone.display,
    href: `tel:${phone.number}`,
  })),
  officesTitle: "Our base",
  offices: [
    {
      city: `${address.locality}, ${address.district}`,
      address: [
        `A/P ${address.locality}`,
        `Taluka ${address.taluka}, District ${address.district}`,
        `${address.region} ${address.postalCode}, ${address.country}`,
      ],
    },
  ],
  details: [
    { label: "Company", value: "Shambala Enterprises" },
    { label: "Owner", value: "Balaso S. Patil" },
    { label: "Experience", value: "25+ years, since the early 2000s" },
  ],
  preparation: {
    title: "A clear brief starts a useful conversation.",
    body: "Call either business number to discuss your requirements. These details help us understand your operation.",
    points: [
      "Factory name and location",
      "Product names and material requirements",
      "Manpower, supervision, or consultation needs",
      "Production scope and preferred timeline",
    ],
  },
};
