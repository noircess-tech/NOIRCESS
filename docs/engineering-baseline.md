# Engineering baseline — EF-01
Audited 2026-12-11 at 97e8c828d463ad3776dbedb20ce3badcf572b00e. Main before work: bc745bee9b63b5a5b7f78456d7d8e08b8699006d.

## Repository findings
Eight HTML pages (index plus seven in pages), six CSS files (~226 KB), five zero-byte JS modules (animations, pricing, products, projects, team); README empty. Root package contains Resend and Upstash dependencies, with no API source or build scripts. Legacy contact uses Formspree with browser validation. No CI workflow or deployment config in inspected tree.

## Link audit
All eight HTML sources inspected for local href/src targets (path existence only; anchors, CSS URLs, external endpoints and runtime behaviour not verified).
- index: missing search.html; four products.html anchors with wrong base; about.html#our-story; three project-details.html anchors; placeholder Instagram, email, WhatsApp.
- All seven nested pages: relative index.html links refer to nonexistent pages/index.html.
- contact, pricing, products, project, service-details, services: missing search.html.
- contact: missing assets/images/contact/contact-hero.webp.
- service-details: missing ../assets/images/services/service-cta.webp.
- contact, pricing, products, project, service-details mark Home current; services has no aria-current page.
- Nested pages have placeholder # and/or WhatsApp links.
No direct PDF/DOCX links found in scanned HTML. Two non-image documents reside in assets/images; do not inspect or redistribute their contents. Owner review needed; exclude from new public asset build, do not delete originals/history without authorization.

## Migration decision
Isolate a Next.js App Router + TypeScript application in web/ while root legacy website remains unchanged and production configuration is untouched. Six clean routes, temporary functional baseline content, route aliases for existing URLs. Shared design and final content are subsequent workstreams. Use generated allowlisted public assets; no source proposal files. Existing contact endpoint retained as native form fallback until CT-02 is validated. Do not send test enquiries. Separate preview root web/; no production promotion. Build validation, external links, live deployment and real mobile metrics are pending.
