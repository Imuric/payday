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

Header and footer navigation use Products, Services, About, and Contact. Products and Services link to sections on the Home page. The footer also links to the approach and FAQ sections.

## Content

- [src/config/home.ts](./src/config/home.ts): hero, verified statistics, product tabs, service cards, production overview, approach, FAQ, and closing heading.
- [src/config/about.ts](./src/config/about.ts): company story, facts, principles, history, and owner.
- [src/config/contact.ts](./src/config/contact.ts): enquiry topics, confirmed contact routes, location, company details, and enquiry preparation.

The catalogue contains the mineral inputs, micronutrient compounds, microbial cultures, process inputs, and dry firewood identified in company quotations. The owner confirmed inclusion of the full industrial product range. Final grades, specifications, and availability should be confirmed before adding detailed claims. Use “early 2000s” and “25+ years” until an exact founding date is confirmed. Do not invent customer names, factory counts, production figures, awards, quotes, or certifications.

Unused source components retain compatibility exports at the bottom of home.ts. They are not part of the rendered business pages.

## Contact

When no endpoint is enabled, Contact displays the existing card layout with company details and a preparation checklist. It does not display a submit button or claim that a message has been delivered.

To activate the existing form, configure contact.action and contact.enabled in site.ts. Use an endpoint with server-side validation. Test delivery before publishing. No third-party service is installed by default.

Business phones and the postal address are centralized in siteConfig.contact. The Contact page derives its routes and offices arrays from those values, and Organization structured data uses the same source. Both phone numbers are clickable telephone links. Keep email off the site until the new domain and its mailbox are confirmed.

## Brand and design

The current wordmark is the company name in Manrope, occupying the original wordmark component. The previous theme's downloadable logo menu, favicon, and share image are not used for the business draft. Discuss any new logo, favicon, imagery, or visual component before adding it.

Keep the current purple, lavender, peach, white, and neutral design. Do not introduce green branding, leaves, plant illustrations, or stock agricultural imagery. Existing layout patterns should be reused for additional content.

## Typography and motion

Manrope (variable weights 200–800) and Geist Mono are self-hosted in public/fonts and declared in [src/styles/global.css](./src/styles/global.css). The main Manrope Latin file is preloaded in [src/layouts/BaseLayout.astro](./src/layouts/BaseLayout.astro).

The existing rise, reveal, header, tab, and CTA motion remains. The global prefers-reduced-motion treatment is preserved.

## Preview and deployment

The site is static Astro 7 with the existing Tailwind Vite plugin. The conversion adds no dependencies, UI framework, analytics, or form provider.

Keep indexable false and the local preview origin until the production domain and content are confirmed. Before deployment, set the real siteUrl, enable indexing if appropriate, and run npm run release:check. The existing wrangler.jsonc is a static-host deployment configuration; no deployment is performed by this draft task.

The milestone and launch checklist is maintained in [WEBSITE_PLAN.md](./WEBSITE_PLAN.md).
