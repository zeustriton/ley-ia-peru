# Specification: Observatorio Ley IA Perú

**ID**: `001-observatorio-ley-ia` | **Mode**: `greenfield` | **Status**: `Approved`

## Problem & Goal
Professionals, students, and organizations in Peru need a clear, didactic, and authoritative interactive web app to understand **Ley N.° 31814** and its Regulation (**D.S. N.° 115-2025-PCM**), measure their organizational readiness, test their knowledge with quizzes, and monitor progress in a live dashboard.

## Visual Direction (Anti-Generic-AI)
- **Editorial civic/legal-tech aesthetic** (warm archival paper `#F7F5F0`, white cards `#FFFFFF` with subtle `#E5E0D8` hairline borders, graphite ink `#14181F`, dignified Peruvian crimson accent `#8E1B24`).
- **Typography**: `Newsreader` (serif headings), `Inter` (UI & body), `JetBrains Mono` (article refs, dates, metrics).
- Zero neon gradients, zero glowing blobs, zero generic glassmorphism.

## User Scenarios (`WHEN / THEN`)
1. **Executive Overview & Timeline**: WHEN user opens the app, THEN key regulatory figures and timeline (2023 → Sep 2025 → Ene 2026 → 2026–2029) are immediately visible.
2. **Didactic Explorer & Risk Classifier**: WHEN user selects a principle or runs the 4-question AI Risk Simulator, THEN the app classifies the use case as *Indebido (Prohibido)*, *Alto Riesgo*, or *Riesgo Aceptable* with legal obligations.
3. **Compliance Readiness Assessment**: WHEN user checks controls across 4 domains (Gobernanza, Riesgos/Datos, Transparencia/Supervisión, Seguridad/Trazabilidad), THEN the readiness index (%) updates live and persists in `localStorage`.
4. **Interactive Quiz**: WHEN user completes the 10-question quiz, THEN each answer displays immediate feedback + normative basis, and final score is saved to history.
5. **Live Dashboard**: WHEN user opens the Dashboard tab, THEN Recharts charts display domain readiness bars, quiz score history, and sector adaptation windows (1–4 years).

## Security & Trust Boundaries (OWASP)
- **Client-only static SPA**: Zero backend secrets or API calls.
- **Untrusted Storage (`A08:2025` / `A10:2025`)**: `localStorage` payloads are parsed with strict Zod schemas; corrupted data fails closed to safe defaults.
- **Headers (`A02:2025` / `A05:2025`)**: `vercel.json` sets CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **No XSS (`A05:2025`)**: Zero `dangerouslySetInnerHTML` or `eval`.
