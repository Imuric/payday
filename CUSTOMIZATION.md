# Shambala Enterprises customization

## Company settings

Edit [src/config/site.ts](./src/config/site.ts).

| Setting                  | Purpose                                                       |
| ------------------------ | ------------------------------------------------------------- |
| name, title, description | Company identity and shared metadata                          |
| siteUrl                  | Confirmed production origin; currently the local preview      |
| indexable                | Enables indexing and sitemap generation; false for this draft |
| language, locale         | English for India                                             |
| socialImage              | Approved share image; empty until supplied                    |
| cta                      | Existing header, hero, and closing call to action             |
| signIn                   | Optional secondary header link, hidden in this business draft |
| contact                  | Existing form endpoint, method, and enabled flag              |
| socials                  | Confirmed social profiles only; empty links are not rendered  |

Header and footer navigation use Products, Services, Our approach, About, and Contact. Products links to the Home page catalogue; Services and Our approach link to /services/ and /approach/. The footer also links to the Home page FAQ. The existing Home page service and approach overviews each link to their detailed page.

## Content

- [src/config/home.ts](./src/config/home.ts): hero, verified statistics, product tabs, service cards, production overview, approach, FAQ, and closing heading.
- [src/config/services.ts](./src/config/services.ts): detailed manpower, supervision and consultation scopes, enquiry labels, and the link to Our Approach.
- [src/config/approach.ts](./src/config/approach.ts): owner-supplied quality and handling practices, regular batch checks, certified laboratory reporting, the official MPCB reference, and the review process.
- [src/config/about.ts](./src/config/about.ts): company story, facts, principles, history, and owner.
- [src/config/contact.ts](./src/config/contact.ts): enquiry topics, confirmed contact routes, location, and enquiry preparation.

The catalogue contains the mineral inputs, micronutrient compounds, microbial cultures, process inputs, and dry firewood identified in company quotations. The owner confirmed inclusion of the full industrial product range. Final grades, specifications, and availability should be confirmed before adding detailed claims. Use “early 2000s” and “25+ years” until an exact founding date is confirmed. Do not invent customer names, factory counts, production figures, awards, quotes, or certifications.

Unused source components retain compatibility exports at the bottom of home.ts. They are not part of the rendered business pages.

The Services and Our Approach pages reuse the existing page hero, section titles, bordered cards, split content layouts, buttons and closing banner. MPCB is linked as a source of official rules and guidance. Do not present this link as company certification, add regulator badges, or invent laboratory names, accreditation schemes, test results or performance guarantees. The practices described reflect the owner's supplied business information.

## Contact

When no endpoint is enabled, Contact displays the existing card layout with a preparation checklist, alongside the business telephone links and postal address. It does not display a submit button or claim that a message has been delivered.

To activate the existing form, configure contact.action and contact.enabled in site.ts. Use an endpoint with server-side validation. Test delivery before publishing. No third-party service is installed by default.

Business phones and the postal address are centralized in siteConfig.contact. The Contact page derives its routes and offices arrays from those values, and Organization structured data uses the same source. Both phone numbers are clickable telephone links. Keep email off the site until the new domain and its mailbox are confirmed.

## Brand and design

The latest owner-supplied company logo is the lettering-only version, stored as [src/assets/brand/shambala-logo-white.svg](./src/assets/brand/shambala-logo-white.svg), an optimized white SVG with a transparent background and outlined lettering. Wordmark.astro renders it in the existing header and footer positions. It is white over the dark hero and in the footer, and inherits the existing ink color in the light header and open mobile menu for legibility. The original artwork is unchanged outside the project, and no additional logo fonts are loaded. The previous theme's downloadable logo menu, favicon, and share image are not used for the business draft. Discuss any new logo design, favicon, imagery, or visual component before adding it.

Keep the current purple, lavender, peach, white, and neutral design. Apart from the supplied logo artwork, do not introduce green branding, leaves, plant illustrations, or stock agricultural imagery. Existing layout patterns should be reused for additional content.

## Typography and motion

Manrope (variable weights 200–800) and Geist Mono are self-hosted in public/fonts and declared in [src/styles/global.css](./src/styles/global.css). The main Manrope Latin file is preloaded in [src/layouts/BaseLayout.astro](./src/layouts/BaseLayout.astro).

The existing rise, reveal, header, tab, and CTA motion remains. The global prefers-reduced-motion treatment is preserved.

## Preview and deployment

The site is static Astro 7 with the existing Tailwind Vite plugin. The conversion adds no dependencies, UI framework, analytics, or form provider.

Keep indexable false and the local preview origin until the production domain and content are confirmed. Before deployment, set the real siteUrl, enable indexing if appropriate, and run npm run release:check. The existing wrangler.jsonc is a static-host deployment configuration; no deployment is performed by this draft task.

The milestone and launch checklist is maintained in [WEBSITE_PLAN.md](./WEBSITE_PLAN.md).
