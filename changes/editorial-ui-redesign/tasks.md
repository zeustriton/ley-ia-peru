# Tasks: Editorial Legal-Journal UI/UX Redesign

## 1. Visual System & Layout Redesign
- [x] 1.1 Rewrite `src/styles.css` with broadsheet hairline rules, sharp radii, dark briefing rail, and editorial typography.
- [x] 1.2 Redesign `src/App.tsx` masthead, edition utility strip, and plain-text underline navigation.
- [x] 1.3 Redesign `OverviewView.tsx` (asymmetrical lead + ink briefing rail + ruled timeline + legal risk matrix table).
- [x] 1.4 Redesign `ExplorerView.tsx`, `AssessmentView.tsx`, `QuizView.tsx`, and `DashboardView.tsx` (sharp Recharts bars/line).

## 2. Verification & Release Gate
- [x] 2.1 Run `npm run typecheck && npm run build && npm test` (9/9 passing).
- [x] 2.2 Write `changes/editorial-ui-redesign/handoff.md`.
- [x] 2.3 Run fresh `sf-verifier-qa` subagent → `changes/editorial-ui-redesign/qa-report.md` (`PASS`).
- [x] 2.4 Complete `security-checklist.md` (`APPROVED`), pass `check-gate`, push to GitHub (auto-deploys Vercel).
