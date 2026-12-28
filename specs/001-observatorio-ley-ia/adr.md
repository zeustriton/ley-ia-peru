# ADR-001: Static Editorial SPA (Vite + React) for Observatorio Ley IA Perú

**Status**: `Accepted` | **Date**: 2026-12-28

## Context and Problem Statement
We need a fast, didactic, and authoritative web app presenting Peru's AI Law (**Ley N.° 31814** and **D.S. N.° 115-2025-PCM**) with interactive risk simulation, compliance scoring, quizzes, and a dashboard — deployed on Vercel with minimal security surface and a modern editorial aesthetic that does not look like generic AI-generated UI.

## Considered Options
- **Option 1**: Static SPA with Vite + React 19 + TypeScript + handcrafted CSS editorial design tokens + Recharts + Zod `localStorage`.
- **Option 2**: Next.js full-stack app with server routes and database.
- **Option 3**: Generic pre-built Tailwind/SaaS dashboard template.

## Decision Outcome
Chosen option: **Option 1**, because v1 requires zero backend persistence or authentication, giving instant edge delivery, zero server attack surface, and complete typographic/palette control.

### Consequences
- **Good**: Zero backend secrets, sub-5s builds, fail-closed Zod validation, clean editorial civic-tech visual identity.
- **Bad**: Quiz history and compliance checklists are stored per browser rather than synced across devices.
