# Tasks: Observatorio Ley IA Perú

## 1. Setup & Editorial Design System
- [x] 1.1 Initialize `spec-factory` (`greenfield`) and write `specs/001-observatorio-ley-ia/spec.md` — verify: `spec-factory validate` passes.
- [x] 1.2 Configure Vite + React 19 + TypeScript strict + `vercel.json` security headers — verify: `npm run typecheck` passes.
- [x] 1.3 Craft editorial design tokens in `src/styles.css` (`#F7F5F0`, `#14181F`, `#8E1B24`, `Newsreader` + `Inter` + `JetBrains Mono`) — verify: built CSS present in `dist/`.

## 2. Domain Data, Persistence & Tests
- [x] 2.1 Curate verified `Ley N.° 31814` & `D.S. N.° 115-2025-PCM` content in `src/data/leyIaData.ts`.
- [x] 2.2 Implement Zod-validated `localStorage` store in `src/lib/storage.ts` (fail-closed on corruption).
- [x] 2.3 Implement `classifyRisk` & `computeReadiness` in `src/lib/metrics.ts` and AAA tests in `src/lib/metrics.test.ts` — verify: `npm test` (7/7 passing).

## 3. Interactive Views & Live Dashboard
- [x] 3.1 Build `OverviewView`, `ExplorerView` (7 principles + risk simulator), `AssessmentView` (12 controls), `QuizView` (8 questions), and `DashboardView` (`Recharts`).
- [x] 3.2 Wire navigation & persistent state in `src/App.tsx` — verify: `npm run build` succeeds.

## 4. Independent Verification, Security Gate & Deployment
- [x] 4.1 Push private GitHub repository (`zeustriton/ley-ia-peru`) and deploy live to Vercel (`https://ley-ia-peru.vercel.app`).
- [x] 4.2 Complete `plan.md`, `adr.md`, `tasks.md`, and `handoff.md`.
- [x] 4.3 Run a **fresh `verifier-qa` subagent session** → `qa-report.md` (`PASS`).
- [x] 4.4 Run `security-release` → `security-checklist.md` (`APPROVED`) + `gitleaks`.
- [x] 4.5 Run `spec-factory check-gate specs/001-observatorio-ley-ia` → exit `0` (8/8 checks).
