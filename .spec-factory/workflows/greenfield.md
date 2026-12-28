---
name: sf-greenfield
description: "Structured Spec Kit-inspired workflow for new projects and major capabilities with Security-First and independent QA gates."
---

# Greenfield Full-Spec Workflow

Use this workflow when starting a new repository or building a major standalone capability.

## Fast Lane
For tiny prototypes or isolated spikes, you may collapse `design` into a single 1-page `plan.md`, but **never skip** the independent `verifier-qa` check or the `security-release` secret/OWASP gate before publishing.

## Security Baseline
- OWASP Top 10:2025
- OWASP LLM Top 10 v2.0 (when AI/LLM/MCP present)
- OWASP ASVS v5.0

## Execution Steps
1. **`spec-architect`** (`specify`): Draft constitution.md (if new repo) and specs/<id>/spec.md with WHEN/THEN scenarios and trust boundaries.
2. **[GATE: `review-spec`]** Confirm spec clarity, acceptance scenarios, and Security & Trust Boundaries before design. — options: `approve | reject`, on reject: `return_to_spec`
3. **`system-architect`** (`design`): Produce plan.md (with trade-offs table), minimal adr.md if needed, and tasks.md with per-group tests.
4. **[GATE: `review-plan`]** Confirm architecture trade-offs, dependencies (A03:2025), and task slices before coding. — options: `approve | reject`, on reject: `abort`
5. **`builder`** (`build`): Implement tasks cleanly with secure defaults and AAA tests; write handoff.md.
6. **`verifier-qa`** (`verify`) *(requires fresh session)*: Independently re-run checks, verify WHEN/THEN scenarios, and write qa-report.md.
7. **[GATE: `qa-gate`]** Independent verifier-qa verdict must be PASS before security/release review. — options: `approve | reject`, on reject: `return_to_build` (checklist: `qa-report.md`)
8. **`security-release`** (`release`) *(requires fresh session)*: Run OWASP Top 10:2025 + LLM Top 10 v2.0 + ASVS v5.0 checklist and prepare PR/release.
9. **[GATE: `security-gate`]** Confirm zero blocking OWASP/secret/SAST findings before final merge or publish. — options: `approve | reject`, on reject: `return_to_build` (checklist: `security-checklist.md`)
