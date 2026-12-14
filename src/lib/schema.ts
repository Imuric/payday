import { siteConfig } from "@/config/site";

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const organization = {
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  telephone: siteConfig.contact.phones[0]?.number,
  address: {
    "@type": "PostalAddress",
    streetAddress: `A/P ${siteConfig.contact.address.locality}, Taluka ${siteConfig.contact.address.taluka}, District ${siteConfig.contact.address.district}`,
    addressLocality: siteConfig.contact.address.locality,
    addressRegion: siteConfig.contact.address.region,
    postalCode: siteConfig.contact.address.postalCode,
    addressCountry: siteConfig.contact.address.countryCode,
  },
  sameAs: siteConfig.socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href),
};

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { ...organization, "@id": absolute("/#organization") },
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: { "@id": absolute("/#organization") },
    },
  ],
});
