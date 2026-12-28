# Security-First Release Checklist (OWASP Baseline)

**Change / Feature**: `001-observatorio-ley-ia`
**Gatekeeper Session**: `security-release`
**Verdict**: `APPROVED`

## 1. OWASP Top 10:2025
- [x] **A01 Broken Access Control**: Static client-only SPA with zero privileged endpoints or auth bypass surface.
- [x] **A02 Security Misconfiguration**: Hardened headers in `vercel.json` (CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS).
- [x] **A03 Supply Chain Failures**: Minimal runtime dependencies (`react`, `recharts`, `lucide-react`, `zod`); future `recharts` v3 upgrade tracked as maintenance note.
- [N/A] **A04 Cryptographic Failures**: No crypto operations or server secrets.
- [x] **A05 Injection**: Zero `dangerouslySetInnerHTML`, `eval`, or `innerHTML` in `src/`; strict CSP `script-src 'self'`.
- [x] **A06 Insecure Design**: Trust boundaries (`localStorage`, static CSP) documented in `spec.md` and `plan.md`.
- [N/A] **A07 Authentication Failures**: Public educational app without login.
- [x] **A08 Software/Data Integrity**: `localStorage` payloads validated with strict Zod schema; corrupted JSON fails closed to defaults.
- [N/A] **A09 Security Logging & Alerting**: Client-only static app; no PII leaves the browser.
- [x] **A10 Exceptional Conditions**: Try/catch fail-closed storage wrapper; explicit root-element guard in `src/main.tsx`.

## 2. OWASP LLM Top 10 v2.0
- [N/A] Educational static site about Peru's AI Law — does not execute live LLM/agent/MCP calls.

## 3. Shift-Left Automated Scans & ASVS v5.0 Spot Checks
- [x] **Secrets (`gitleaks`)**: Verified on staged diff (`no leaks found`).
- [x] **Independent QA**: `specs/001-observatorio-ley-ia/qa-report.md` verdict is **`PASS`** (session `8d425522-a16f-433e-b1f8-19f22b6a6327`).
- [x] **Live Production Headers**: Verified `HTTP/2 200` + security headers on `https://ley-ia-peru.vercel.app`.

## Blocking Findings
- None.
