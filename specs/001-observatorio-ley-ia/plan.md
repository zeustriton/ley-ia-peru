# Implementation Plan: Observatorio Ley IA Perú

**Spec**: [`spec.md`](./spec.md) | **Date**: 2026-12-28 | **ADR**: [`adr.md`](./adr.md)

## Technical Approach
Static client-side single-page application built with **Vite + React 19 + TypeScript (strict)**, **Recharts** for editorial data visualizations, **Lucide** icons, and **Zod** for fail-closed `localStorage` validation. Deployed on Vercel with hardened HTTP security headers (`vercel.json`).

## Architecture Trade-Offs (`system-design-primer`)

| Dimension | Choice | Trade-Off / Rejected Alternative |
| :--- | :--- | :--- |
| **Simplicity / Hosting** | Static SPA (Vite + Vercel) | Zero server attack surface & fast deploys; no cross-device user accounts in v1 |
| **Visual Design** | Custom CSS tokens (`#F7F5F0`, `#14181F`, `#8E1B24`, `Newsreader` + `Inter`) | Avoids generic AI-template utility look; requires intentional handcrafted styling |
| **Persistence** | Browser `localStorage` validated with Zod | Offline-friendly & zero PII leaves the browser; data stays local per device |
| **Availability vs Consistency** | Client-side static bundle (CDN edge) | High availability and low latency; no shared server state required |
| **Security Blast Radius** | Static build, strict CSP, zero `dangerouslySetInnerHTML` | Minimizes XSS/supply-chain exposure |

## Dependencies Added (`OWASP A03:2025`)
- `react` / `react-dom` — UI runtime
- `recharts` — editorial charts for readiness & sector timeline *(note: v2.15.x installed; future v3 upgrade tracked as maintenance item)*
- `lucide-react` — crisp monochrome UI icons
- `zod` — strict `localStorage` schema validation (fail-closed)
- Dev: `vite`, `@vitejs/plugin-react`, `typescript`, `vitest`

## Files Created
- `index.html`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `package.json`
- `src/styles.css` — editorial civic-tech design system
- `src/data/leyIaData.ts` — curated legal content (`Ley N.° 31814` & `D.S. N.° 115-2025-PCM`)
- `src/lib/storage.ts` — Zod-validated `localStorage` persistence
- `src/lib/metrics.ts` & `src/lib/metrics.test.ts` — risk classifier, readiness calculator & 7 AAA unit tests
- `src/components/{OverviewView,ExplorerView,AssessmentView,QuizView,DashboardView}.tsx`
- `src/App.tsx`, `src/main.tsx`

## Test & Verification Strategy
- `npm run typecheck` (strict TypeScript + `noUncheckedIndexedAccess`)
- `npm run build` (`vite build`)
- `npm test` (`vitest run`, 7 unit tests)
- `gitleaks dir .` (zero hardcoded secrets)
- Live HTTP security-header check on `https://ley-ia-peru.vercel.app`
