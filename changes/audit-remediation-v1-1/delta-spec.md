---
change_id: "audit-remediation-v1-1"
mode: brownfield
skip_specs: false
status: approved
---

# Delta Spec: External Audit Remediation (v1.1)

## Why
Independent audit by `z.ai` (`Informe-Revision-Specs-Ley-IA-Peru.pdf`) identified 9 findings (`H1`–`H9`): 1 HIGH runtime vulnerability (`zod`), 7/12 principles implemented, fake 18% initial score, missing SEO/public assets, missing `README.md`/`LICENSE`, incomplete `.spec-factory/constitution.md`, missing a11y CSS, stale doc counts, and >500 kB initial bundle.

## ADDED Requirements
- **FR-002 (updated)**: `PRINCIPLES` MUST expose all **12 official principles** of Art. 7, D.S. N.° 115-2025-PCM (`a`–`l`).
- **FR-007**: `DEFAULT_STATE.checkedControls` MUST be `[]` (new users start at **0%**).
- **FR-008**: `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, and Open Graph meta tags MUST return HTTP `200` in production.
- **FR-011**: `README.md` and `LICENSE` (MIT) MUST exist at repo root.
- **FR-012**: `src/styles.css` MUST include `:focus-visible`, `prefers-reduced-motion`, and `prefers-contrast`.
- **FR-013**: `npm audit --omit=dev` MUST report **0 vulnerabilities**.

## MODIFIED Requirements
- Removed unused `lucide-react` dependency and upgraded `zod` to `^4.6.7`.
- Lazy-loaded `DashboardView` with `React.lazy` + `Suspense` (eliminating the >500 kB chunk warning).
- Completed `.spec-factory/constitution.md` with zero placeholders.
