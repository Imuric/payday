# Shambala Enterprises website plan

## Positioning

Shambala Enterprises supplies raw materials and micronutrient inputs for enriched compost production and provides skilled manpower, qualified supervision, and consultation to sugar factories.

The business is owned by Balaso S. Patil, is based in southern Maharashtra, and has more than 25 years of experience, with its beginnings in the early 2000s. Use that wording rather than inventing an exact founding date.

The brand should communicate experience, capability, quality, and continuous improvement. Give the company a substantial industrial presence through clear writing and the existing generous layouts. Keep every factual claim grounded in the information supplied by the owner.

## Design boundaries

- Keep Manrope, Geist Mono, the current dark purple, lavender, peach, white, and neutral palette, grain, spacing, rounded cards, and restrained motion.
- Reuse the existing header, footer, hero, statistics, tabbed panels, bordered grids, page heroes, FAQ, and closing banner.
- Do not introduce green branding, plants, leaves, agricultural illustrations, or stock farm imagery.
- Discuss any additional visual component, illustration, logo design, or interaction before adding it.
- Present the company name as text in the existing wordmark slot until approved brand assets are available.
- Remove unrelated payroll UI, subscription pricing, fictional clients, testimonials, team portraits, metrics, and certification seals from rendered pages.
- Keep private operational background out of all website copy.

## Public content

### Home

1. **Hero:** Shambala Enterprises; a strong introduction to better inputs and experienced production support.
2. **Experience:** 25+ years; established in the early 2000s; two business areas, Products and Services.
3. **Products:** mineral inputs, micronutrient compounds, microbial cultures, and process/factory supplies, verified from company quotations. The owner approved the full industrial range, including ETP/CPU inputs and dry firewood.
4. **Services:** skilled manpower, production supervision, and enriched compost consultation.
5. **Production support:** explain material inputs, pressmud enrichment, moisture management, and supervision at an overview level. Publish no formulations, ratios, or unverified agronomic claims.
6. **Approach:** quality, capable people, and continuous improvement, using the current gradient cards.
7. **FAQ:** clear questions based on confirmed company information.
8. **Closing banner:** invite discussion of product and service requirements.

### About

Use the existing story, facts, principles, and process layouts to tell a more developed company story. Name Balaso S. Patil as owner. Do not invent founder quotations, awards, clients, expansion dates, production volumes, or environmental performance figures. Show no unrelated team photography.

### Contact

Adapt the existing contact layout for product and service enquiries. Include the verified Kanegaon, Walwa, Sangli address and both business phone numbers. Leave email unset until the domain-based address is confirmed. Keep form submission unavailable until a real endpoint is configured; do not suggest that an enquiry has been sent.

### Navigation

Products → `/#products`; Services → `/#services`; About → `/about/`; Contact → `/contact/`.

## Existing component map

| Current component                | Shambala purpose                                                |
| -------------------------------- | --------------------------------------------------------------- |
| `Hero.astro`                     | Company introduction with the existing gradient and CTA         |
| `Proof.astro`                    | Verified company facts, without a fictional testimonial         |
| `Product.astro`                  | Product categories in the existing accessible tabs              |
| `Bento.astro`                    | Three service cards in the existing bordered grid               |
| `Global.astro`                   | Production support overview in the current pastel panel         |
| `Stories.astro`                  | Company approach using existing purple and peach gradient cards |
| `Faq.astro`                      | Relevant native disclosure questions                            |
| `Closing.astro`                  | Business enquiry banner                                         |
| Existing About and Contact pages | Company story and enquiry information                           |

## Milestones

| Milestone             | Deliverable                                                                         | Status                                                                       |
| --------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| M1 — Plan             | Positioning, content map, checklist, and design boundaries                          | Complete                                                                     |
| M2 — Foundation       | Company settings, wordmark text, navigation, preview metadata                       | Draft complete                                                               |
| M3 — Home             | Product and service copy in reused components                                       | Draft complete                                                               |
| M4 — Supporting pages | About, owner story, Contact, and 404                                                | Draft complete                                                               |
| M5 — Validation       | Formatting, types, production build, mobile, desktop, keyboard, links, and metadata | Verified                                                                     |
| M6 — Launch content   | Confirm product list, contacts, domain, approved brand assets, and enquiry delivery | Partially complete; domain, email, brand assets and enquiry delivery pending |

## Implementation checklist

- [x] Record confirmed facts and public positioning.
- [x] Map the company content to the current components.
- [x] Record design boundaries and approval points.
- [x] Replace template branding, navigation, and metadata.
- [x] Write the Home page around Products and Services.
- [x] Replace fake statistics, clients, and testimonials with confirmed information.
- [x] Adapt the About page and owner information.
- [x] Adapt Contact without fabricated contact details or a nonfunctional submission flow.
- [x] Preserve typography, color treatment, motion, responsive behavior, and accessibility.
- [x] Update site customization documentation.
- [x] Run `npm run release:check` and inspect the diff.
- [x] Verify the local site at representative desktop and mobile sizes.
- [x] Verify keyboard focus, tabs, FAQ, navigation, console output, and metadata.
- [ ] Review the draft with the owner before launch.

## Information still needed

- Final product grades, specifications, current availability, and any approved product photographs. Product names are populated from the supplied quotations.
- Website domain and domain-based business email. Business phone numbers and the postal address have been verified and populated.
- Approved logo and social links, if available.
- Real project/customer names and images that may be published, if any.
- An optional online form endpoint, if submitted enquiries are wanted. Direct telephone enquiries are already available.

Until a production domain is confirmed, use the local preview origin and disable indexing. The owner has authorized committing and pushing the current website draft. Public launch remains pending the remaining launch details and review.

## Document review update

- [x] Review the owner-supplied product quotations and business correspondence.
- [x] Verify the business phone numbers and postal address visually against letterheads.
- [x] Populate the full industrial catalogue using the existing tabs.
- [x] Add telephone links and the confirmed address to the existing Contact layout.
- [x] Keep email absent until the domain and mailbox are confirmed.
- [x] Keep source PDFs, rates, quantities, financial terms, identifiers, and banking details outside the website and repository.
- [ ] Confirm which customer/project references may be displayed publicly.
- [x] Revalidate the four product tabs and telephone links at desktop, tablet, and mobile sizes.
