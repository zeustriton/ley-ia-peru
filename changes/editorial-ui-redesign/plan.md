# Implementation Plan: Editorial Legal-Journal UI/UX Redesign

**Spec**: [`delta-spec.md`](./delta-spec.md) | **Date**: 2026-12-28

## Technical Approach
Pure CSS + JSX layout redesign using existing design tokens, `Newsreader` / `Inter` / `JetBrains Mono`, and Recharts. Zero new npm dependencies.

## Architecture Trade-Offs

| Dimension | Choice | Trade-Off / Rejected Alternative |
| :--- | :--- | :--- |
| **Visual Language** | Broadsheet editorial (sharp `0–2px` corners, hairline rules, dark briefing rail) | Rejects puffy SaaS rounded cards and icon-spammed pill tabs |
| **Dependencies (`A03:2025`)** | Zero new packages | Keeps bundle and supply chain unchanged |
| **Responsive Layout** | CSS Grid with clean single-column mobile collapse (`@media <= 860px`) | Preserves readability on both desktop and phone |

## Files to Modify
- `src/styles.css`
- `src/App.tsx`
- `src/components/OverviewView.tsx`
- `src/components/ExplorerView.tsx`
- `src/components/AssessmentView.tsx`
- `src/components/QuizView.tsx`
- `src/components/DashboardView.tsx`
