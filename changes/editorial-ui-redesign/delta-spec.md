---
change_id: "editorial-ui-redesign"
mode: brownfield
skip_specs: false
status: approved
---

# Delta Spec: Editorial Legal-Journal UI/UX Redesign

## Why
The initial UI looked like a generic AI-generated SaaS dashboard (uniform white rounded cards, pill nav tabs with icons, symmetrical 4-box KPI strip). This change transforms the portal into a refined **editorial legal journal / civic-tech broadsheet** inspired by *Financial Times*, *OjoPúblico*, and *Gaceta Jurídica* — preserving 100% of existing interactive functionality.

## Impact
- `src/styles.css` — sharp broadsheet geometry (`0–2px` radii), hairline rules (`#D5CEC2`), ink-black contrast rail (`#14181F`), typographic scale contrast, zero pill-card monotony.
- `src/App.tsx` — thin edition utility strip + bold `Newsreader` masthead + double-rule + text-only underline navigation (no icons cluttering nav).
- `src/components/{OverviewView,ExplorerView,AssessmentView,QuizView,DashboardView}.tsx` — asymmetrical editorial layout, ruled legal risk table, sharp flat charts, workbook-style checklist and quiz.

## MODIFIED Requirements

### Requirement: Distinct non-generic editorial visual hierarchy
The portal MUST avoid uniform rounded card grids and icon-heavy pill navigation, using instead:
- A publication masthead with edition metadata and plain-text underline navigation.
- An asymmetrical front page pairing a serif lead column with a high-contrast dark briefing rail.
- Ruled hairline tables/ledgers for risk tiers, regulatory timeline, and compliance audits.
- Sharp rectangular chart geometry (`radius=0`) in Recharts with editorial ink/crimson/slate colors.

#### Scenario: Existing functionality preserved
- **WHEN** the user navigates all 5 sections (`Resumen`, `Guía y Riesgos`, `Autoevaluación`, `Cuestionario`, `Dashboard`)
- **THEN** risk classification, 12-control weighted readiness, 10-question quiz, `localStorage` persistence, and all 3 Recharts visualizations continue working without regression.

## Security & Trust Boundaries (OWASP)
- **Zero new dependencies (`A03:2025`)** and **zero unsafe DOM/HTML APIs (`A05:2025`)**.
- Strict CSP in `vercel.json` remains intact.
