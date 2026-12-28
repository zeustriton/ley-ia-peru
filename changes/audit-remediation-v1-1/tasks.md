# Tasks: Audit Remediation v1.1

- [x] 1.1 H1/C3: Remove unused `lucide-react` and upgrade `zod@^4.6.7` — verify: `npm audit --omit=dev` → 0 vulnerabilities.
- [x] 1.2 H3/C1: Expand `PRINCIPLES` to all 12 official principles (a–l) and update heading in `ExplorerView.tsx`.
- [x] 1.3 H4/C2: Reset `DEFAULT_STATE.checkedControls` to `[]` (0% on first visit) + regression test.
- [x] 1.4 H2/C4: Add `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, and OG tags in `index.html`.
- [x] 1.5 H5/C5: Complete `.spec-factory/constitution.md` (zero placeholders).
- [x] 1.6 H6/C9: Add `:focus-visible`, `prefers-reduced-motion`, and `prefers-contrast` in `src/styles.css`.
- [x] 1.7 H8/C8: Lazy-load `DashboardView` (`React.lazy` + `Suspense`) — zero >500 kB chunk warnings.
- [x] 1.8 H9: Add `README.md` and `LICENSE` (MIT).
- [x] 1.9 H7: Verify `npm run typecheck && npm run build && npm test` (11/11 passing).
- [x] 2.1 Fresh `sf-verifier-qa` subagent → `qa-report.md` (`PASS`).
- [x] 2.2 Complete `security-checklist.md` (`APPROVED`) + `check-gate` + `gitleaks` + push to GitHub/Vercel.
