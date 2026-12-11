# NOIRCESS UI — WS-02
## Brand
Exact palette: #0A1F44, #0D3E7C, #1579E6, #5BAFF9, #B9DEFF, #EAF6FF. Semantic tokens in web/src/styles/tokens.css. Deep navy/light ice appearances, system preference by default; explicit data-theme="dark"/"light"/"system" supported. Theme picker and persistence are GX-04. Electric blue is an accent, not a default small-text colour. Opaque text and button contrast pairs have numerical regression tests; rendered glass contrast and assistive technology testing remain for QA.
## Components
Import Surface, Button, ActionLink, Icon, TextField and TextArea from @/components/ui. Use Surface kind="glass" for selected layered content, "raised" for tactile panels, "recessed" for embedded controls, "flat" for reading, "illuminated" for one prominent highlight. Glass has solid fallback and disables blur on small screens. Buttons support primary, outline, glass and raised variants; use ActionLink for routes, Button for actions, specify type="submit" for forms. Inputs are wrapped in accessible labels. Decorative icons are aria-hidden; icon-only actions need accessible names.
## Layout and type
Use ui-bento for adaptive cards and data-wide="true" for a two-column span on desktop, ui-stack for vertical composition, ui-actions for wrapped actions, ui-eyebrow for labels. System sans-serif font stack avoids network-dependent font downloads; a licensed local brand font may be added after review. Editorial scale uses responsive clamp headings. Keep generous whitespace and don't apply every effect to every surface.
## Motion
Opt in with ui-enter (optional data-delay 1/2) and ui-interactive for fine-pointer hover. CSS opacity/transform only; no blocking intro or perpetual animation; reduced-motion disables movement. Real page transitions/search/navigation later in WS-03. Existing temporary page content uses these components as integration examples, not final page designs.
## Validation
Run npm test for palette/contrast and existing foundation tests, npm run lint, npm run build, npm run typecheck. Test both themes in the browser, narrow widths, focus, reduced motion and glass contrast before release. No new dependencies or AI imagery added.
