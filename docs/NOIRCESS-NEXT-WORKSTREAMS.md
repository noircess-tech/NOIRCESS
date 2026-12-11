# NOIRCESS Next — implementation programme

Status: Planning baseline; all implementation tasks pending.
Branch: feature/noircess-next. Production main must remain unchanged until approved release.

## Approved requirements
- Six core pages: Home (/), Products (/products), Solutions (/solutions), Work (/work), Company (/company), Contact (/contact). Product, solution, case study and legal detail routes are supporting routes, not core navigation. Innovation lives on Home/Company; industries and pricing within Solutions. No standalone Newsroom.
- Brand palette: #0A1F44 #0D3E7C #1579E6 #5BAFF9 #B9DEFF #EAF6FF. Glassmorphism, selective neumorphism, bento, cinematic motion, editorial minimalism. Meta and Google Antigravity as inspiration, not replicas. Real photography and authentic product imagery, no AI images. Retain brand/logo/tagline Technology. Innovation. Impact.
- Minimal footer: logo/tagline, six core links, verified social icons, privacy and terms, dynamic copyright; no large directories or newsletter.
- Core team only: Emmanuel Walei — Founder & C.E.O.; Brenda Lagat — Co-Founder & Head of Tech; Stacy Maua — Project Manager; Ryan Lagat — Head of Product; Ryan Tinega — Head of Creative.
- Proposed architecture: Next.js App Router + TypeScript with reusable components and semantic CSS tokens. Verify compatibility and document deviations. Preserve current site while migration is in progress.

## Workstreams and backlog
### WS-01 — Engineering foundation
- [ ] EF-01 Audit existing routes, assets, dependencies and deployment baseline; record broken links and potential public document exposure without reproducing documents.
- [ ] EF-02 Review potentially confidential public documents with owner; remove from deployable assets only when authorised; plan history remediation if required.
- [ ] EF-03 Establish Next.js App Router, TypeScript and lint/build scripts; preserve existing content and working contact route during migration.
- [ ] EF-04 Migrate reusable assets, establish route redirects and document local setup/environment variables.
- [ ] EF-05 Configure branch-based CI and preview workflow; verify production main remains unchanged.

### WS-02 — Design system
- [ ] DS-01 Implement exact six approved brand colours and semantic light/dark tokens; validate text contrast.
- [ ] DS-02 Build glass, raised/neumorphic, recessed and flat surface primitives with fallback for blur.
- [ ] DS-03 Implement typography, spacing, buttons, links, icons, inputs and responsive grid tokens.
- [ ] DS-04 Establish motion primitives with reduced-motion support, focus states and mobile performance safeguards.
- [ ] DS-05 Document component variants and visual acceptance examples.

### WS-03 — Global experience
- [ ] GX-01 Build adaptive shared header with six core links, route-aware states and mobile menu.
- [ ] GX-02 Build minimal shared footer: logo, tagline, six links, verified social icons, privacy/terms and dynamic year.
- [ ] GX-03 Implement accessible global search overlay for published content only; no dead links.
- [ ] GX-04 Build route transitions, system/light/dark appearance, 404 and navigation fallbacks.
- [ ] GX-05 Validate keyboard focus, escape handling, navigation and small-screen layouts.

### WS-04 — Home
- [ ] HM-01 Build cinematic hero with clear brand statement and restrained blue illumination.
- [ ] HM-02 Present product ecosystem and featured product with authentic imagery.
- [ ] HM-03 Build solutions bento grid and selected work preview.
- [ ] HM-04 Add company/innovation introduction and contact CTA; verify all links.

### WS-05 — Products
- [ ] PD-01 Build product overview for STOXA, ZENTRO, FINO and HAULO.
- [ ] PD-02 Build reusable product detail routes and product-specific visual sections.
- [ ] PD-03 Showcase genuine screenshots, demos and verified feature/status information; do not invent releases.
- [ ] PD-04 Connect official product links where confirmed; verify cross-device layouts.

### WS-06 — Solutions
- [ ] SL-01 Build six capability overview cards: software engineering, AI, digital transformation, creative technology, technology advisory, IT & cloud.
- [ ] SL-02 Build reusable capability detail routes and relevant industry applications.
- [ ] SL-03 Present delivery methodology and engagement/pricing only where verified.
- [ ] SL-04 Connect relevant case studies and contact wizard entry points.

### WS-07 — Work
- [ ] WK-01 Separate client work and engineering case studies from proprietary product catalogue.
- [ ] WK-02 Build responsive project gallery and accessible category filters.
- [ ] WK-03 Build case study template with challenge, approach and verified outcome.
- [ ] WK-04 Use only approved real project assets, claims and customer testimonials.

### WS-08 — Company
- [ ] CO-01 Consolidate About and Team into Company; preserve verified story, mission, vision and values.
- [ ] CO-02 Add exactly five core team members with approved names and titles; no additional members.
- [ ] CO-03 Match authentic portraits to verified identities; use neutral placeholder if unavailable.
- [ ] CO-04 Integrate company culture, innovation and verified milestones; no standalone Newsroom or Innovation core page.

### WS-09 — Contact
- [ ] CT-01 Build adaptive enquiry pathways and multi-step project wizard with review and validation.
- [ ] CT-02 Implement secure server-side enquiry handling with Resend, rate limiting, spam protection and environment-only secrets; retain functional fallback until verified.
- [ ] CT-03 Implement accessible submission/loading/error/success states and optional confirmation email.
- [ ] CT-04 Replace contact/social placeholders with verified details; do not send test mail to real clients without permission.

### WS-10 — Quality and security
- [ ] QA-01 Test all six routes, detail pages, legacy redirects and internal links.
- [ ] QA-02 Test responsive layouts, keyboard navigation, WCAG AA contrast and reduced motion.
- [ ] QA-03 Optimise image formats, font loading and bundle; measure mobile Lighthouse and Core Web Vitals rather than claim targets achieved.
- [ ] QA-04 Add page metadata, canonical URLs, Open Graph, sitemap and robots; verify domain before setting canonical.
- [ ] QA-05 Check dependency vulnerabilities, security headers, contact validation and privacy/terms content; no invented legal or company claims.

### WS-11 — Release
- [ ] RL-01 Run clean install, lint, typecheck, build and end-to-end tests; attach evidence.
- [ ] RL-02 Deploy branch preview if available and inspect desktop/mobile rendered pages.
- [ ] RL-03 Open PR with migration notes, test evidence, known blockers and rollback plan.
- [ ] RL-04 Await explicit approval before merging or promoting production; verify deployment after approval.

## Execution gates
WS-01 → WS-02 → WS-03 → WS-04–09 (independent once shell is stable) → WS-10 → WS-11. Maintain task IDs in commits and PR descriptions. Mark done only after implementation and validation. Document blockers, avoid invented content or functionality, and do not merge/deploy production without approval.

## Acceptance targets (not measured baseline)
No broken links; functional accessible navigation and contact flow; WCAG AA contrast; mobile Lighthouse performance >=90 and accessibility >=95 as targets; LCP <=2.5s, INP <=200ms, CLS <=0.1 where measured appropriately; clean install, build, lint, typecheck and end-to-end checks; reviewed preview.
