# Project Constitution — Observatorio Ley IA Perú

## Core Principles
1. **Single Source of Truth**: Keep specs, decisions, legal citations, and agent instructions versioned in git.
2. **Author != Reviewer**: The agent session that writes code may not approve its own QA or security gate.
3. **Security-First (OWASP)**: Embed Top 10:2025, ASVS v5.0, CSP headers, and mandatory `npm audit --omit=dev` from spec to release.
4. **Honest Metrics & Grounded Content**: Never pre-seed fake scores (new users start at `0%`) and always verify regulatory facts against official primary sources (`gob.pe`, El Peruano).
5. **Evidence Over Claims**: Every change ships with automated AAA tests, real command outputs, and reproducible verification.

## Technical Constraints
- **Language / Runtime**: TypeScript 5.8 / React 19 / Vite 6 on Node.js `>=20`
- **Test Runner**: `vitest` (`npm test`)
- **Security Scans**: `npm audit --omit=dev` + `gitleaks` (secrets) + strict CSP in `vercel.json`
- **Performance Baseline**: Lazy-load heavy visualization views (`DashboardView`) to keep initial bundle lean

**Version**: 1.1.0 | **Ratified**: 2026-12-28
