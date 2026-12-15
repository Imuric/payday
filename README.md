# Shambala Enterprises

Business portfolio for Shambala Enterprises, owned by Balaso S. Patil and based in southern Maharashtra. The company began in the early 2000s and has more than 25 years of experience.

The site presents two business areas:

- **Products:** mineral inputs, micronutrient compounds, microbial cultures, ETP/CPU process inputs, and factory supplies.
- **Services:** skilled manpower, qualified production supervision, and technical consultation.

This is a local draft. Product names, the Kanegaon/Sangli business address, and both telephone numbers have been verified from company documents supplied by the owner. The full industrial range is included, with the owner's confirmation. The owner-supplied logo is used in the header and footer. Product specifications, availability, the production domain, domain-based email, and social sharing assets still need final confirmation. No customer names, testimonials, certification claims, or financial document details are published. The source PDFs remain outside the repository.

See [WEBSITE_PLAN.md](./WEBSITE_PLAN.md) for the positioning, component map, milestones, checklist, and remaining launch content.

## Design and pages

The website reuses the existing Payday template components: the purple and peach grainy hero, statistics strip, accessible tabs, bordered service cards, pastel production panel, gradient approach cards, FAQ, About page, and closing banner. It uses self-hosted Manrope and Geist Mono and preserves the existing reveal animations and reduced-motion treatment.

The existing wordmark positions use the owner-supplied Shambala logo, recolored white with a transparent background. Its lettering is outlined, so it requires no extra fonts. The header uses the same monochrome artwork in the existing ink color on light backgrounds for legibility. No additional green branding, plant illustrations, leaf motifs, or stock farm imagery have been added.

- Home: company introduction, Products, Services, production support, approach, and FAQ.
- Services: detailed skilled manpower, production supervision and technical consultation, with service-specific enquiry links.
- Our Approach: input quality, regular batch checks, certified laboratory reports, responsible handling and an official MPCB guidance reference.
- About: company story, confirmed facts, principles, and owner information.
- Contact: verified telephone links, postal address, and enquiry preparation. The existing form is rendered only when a real endpoint is configured and enabled.
- 404: branded fallback with a link home.

## Development

Requires Node.js 22.23.4 or newer and npm 12.2.3 or newer. The package manager version is recorded in package.json, and .npmrc enables strict peer dependency checks.

```bash
npm ci
npm run dev
```

The development URL is http://localhost:4321/. With an older installed npm, use `npx --yes npm@12.2.3 ci` for the recorded version.

```bash
npm run release:check
npm audit
npm audit --omit=dev
```

The release check runs Astro/TypeScript diagnostics, the static production build, and Prettier. Production output is generated in dist. There is no separate automated test suite configured.

## Content and launch configuration

Edit [src/config/site.ts](./src/config/site.ts) for the company identity, navigation, contact endpoint, social links, and production origin. Home, Services, Our Approach, About, and Contact copy live in the adjacent configuration files. Services and Our Approach have dedicated routes at /services/ and /approach/, linked from the header, footer, and their Home page overviews. See [CUSTOMIZATION.md](./CUSTOMIZATION.md).

Before launch:

1. Confirm product specifications and availability, the production domain, and the domain-based business email. Phone numbers and the postal address are already populated from company letterheads.
2. Replace the local siteUrl and set indexable to true. Draft pages currently use noindex and robots.txt disallows crawling; a sitemap is generated only when indexing is enabled.
3. Add an approved social sharing image if available. The supplied company logo is already in use; social image metadata is omitted while socialImage is empty.
4. Configure a real form action and enable contact submission only after its server-side validation and delivery have been tested. There is no default form provider or backend.
5. Review the company copy and run the release checks again.

Do not put private operational background into public copy. Add customer or project names only with permission and use verified numbers for any future performance claims.

## Dependency versions

Verified against the npm registry on December 14, 2026. The lockfile records exact versions; package ranges stay within compatible stable releases.

| Package                            | Version |
| ---------------------------------- | ------- |
| Astro                              | 7.5.1   |
| `@astrojs/sitemap`                 | 3.7.8   |
| Tailwind CSS / `@tailwindcss/vite` | 4.3.5   |
| Sharp                              | 0.35.6  |
| `@astrojs/check`                   | 0.9.12  |
| TypeScript                         | 6.0.3   |
| `@types/node`                      | 26.6.12 |
| Prettier                           | 3.10.3  |
| Vite (provided by Astro)           | 8.4.3   |
| npm                                | 12.2.3  |

TypeScript 6.0.3 is the newest stable version supported by `@astrojs/check` 0.9.12. TypeScript 7 is not supported by the stable checker, so keep TypeScript below version 7 until the checker supports it.

Vite is managed by Astro and satisfies the Tailwind plugin's peer requirement without a duplicate direct declaration. Sharp remains explicit because the theme uses Astro's image pipeline.

The `css-what` override selects 8.1.0 or newer within version 8 to fix selector injection and parser/stringifier stack exhaustion advisories in Astro's SVGO dependency tree. Version 8 uses ESM, supported by the project's Node.js minimum. Revisit this override when SVGO's declared dependency includes the patched version. The YAML override keeps Astro's build and editor tooling on the compatible 2.9.1 release line.

## Theme provenance and license

Adapted from the MIT-licensed Payday Astro theme by Andrei Alba. The original copyright and third-party notices are retained in [LICENSE](./LICENSE). Unused SaaS components and their licensed source assets remain as template references; the business routes do not render them.

## Credits

- [Manrope](https://github.com/googlefonts/manrope) by The Manrope Project Authors, under the SIL Open Font License
- [Geist Mono](https://github.com/vercel/geist-font) by Vercel, under the SIL Open Font License
- The fictional company logos are set in Outfit, Syne, Bricolage Grotesque, Archivo, Urbanist, and Familjen Grotesk, all under the SIL Open Font License, converted to outlines
- [Lucide](https://lucide.dev/), under the ISC License
- [Bootstrap Icons](https://icons.getbootstrap.com/), under the MIT License
- [Simple Icons](https://simpleicons.org/), under CC0
- Photography from Pexels: [Roy Gagaza](https://www.pexels.com/photo/40072144/), [Kampus Production](https://www.pexels.com/photo/6248967/), [Uiliam Nörnberg](https://www.pexels.com/photo/30767572/), [Tima Miroshnichenko](https://www.pexels.com/photo/8727533/), [Kampus Production](https://www.pexels.com/photo/8636645/), and [Tran Nhu Tuan](https://www.pexels.com/photo/32844861/)
