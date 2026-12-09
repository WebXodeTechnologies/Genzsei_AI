# Phase-wise Developer Guide

**Version:** 2.0

## Delivery principle

Build the platform foundation first, then deliver complete vertical slices. Do not attempt to implement every module at once. Keep one FastAPI service with modular capabilities until real scale requires separation.

## Phase 0 — Product and repository foundation
- Approve v2.0 product requirements.
- Create monorepo and branch strategy.
- Configure Next.js, TypeScript strict mode and Tailwind.
- Configure FastAPI, Pydantic and Pytest.
- Configure MongoDB environments.
- Define environment variables and secret handling.
- Establish linting, formatting and CI.

**Done when:** both applications run locally; CI checks pass; environment setup is documented.

## Phase 1 — Identity, adult eligibility and profile
- Implement registration, authentication and sessions.
- Add 18+ eligibility gate and date-of-birth handling with data minimisation.
- Build profile and preferences.
- Add purpose-specific consent records.
- Add private media upload foundation.
- Add export/delete request foundation.

**Done when:** private resources are owner-protected; consent is auditable; mobile onboarding works.

## Phase 2 — Modular platform shell
- Build module registry and activation settings.
- Build goals per module.
- Build dashboard based on active modules.
- Implement pause/resume semantics.
- Create common plan, task and recommendation interfaces.

**Done when:** a user can activate one module without completing others; deactivation pauses schedules but preserves history.

## Phase 3 — AI foundation and on-demand coach
- Build FastAPI service authentication.
- Implement provider adapter and prompt registry.
- Implement module-scoped context builder.
- Define Pydantic schemas.
- Add output validation, safety and cost tracking.
- Build chat and recommendation history.

**Done when:** on-demand AI uses authorised context, returns validated output and fails gracefully.

## Phase 4 — Initial domain vertical slices
Select a small launch set. Recommended first slices:
- Fitness and workout planning/tracking.
- Nutrition and meal planning with dietary preferences.
- Fashion reference analysis and basic personal styling.

Each slice includes profile inputs, goal, plan, editable tasks, execution logging, progress and feedback.

**Done when:** each selected module is useful end-to-end, not merely a static AI response.

## Phase 5 — Grooming and visual AI
- Add grooming preferences and routines.
- Add fashion/grooming image analysis.
- Add asynchronous illustrative image generation.
- Add asset lifecycle, consent, quota and deletion controls.
- Add trend catalogue with source/freshness metadata.

**Done when:** uploads are private, consented, validated and deletable; outputs are labelled as illustrative.

## Phase 6 — Proactive guidance
- Add schedule configuration, timezone and quiet hours.
- Add scheduler/worker and idempotent job model.
- Generate daily tasks and weekly reviews.
- Add notification preferences, pause/resume and snooze.
- Add monitoring and failure recovery.

**Done when:** scheduled jobs are reliable, duplicate-safe and fully user-controllable.

## Phase 7 — Personality, lifestyle and progress
- Add development goals and practice tasks.
- Add habits, routines and reflection.
- Add progress reports across active modules.
- Add adaptive suggestions with user approval.

**Done when:** each module retains independent progress and AI summaries distinguish actual data from interpretation.

## Phase 8 — Production hardening
- Security review and threat modelling.
- Load/performance testing.
- Backup/restore and deletion verification.
- Provider cost/latency evaluation.
- Accessibility and responsive QA.
- Production monitoring and incident runbooks.

## Antigravity IDE project instructions

Create repository-level `AGENTS.md` and `.agent/rules/` for frontend, backend, Python AI, database and security conventions. Add workflows for feature development, code review and testing. Keep rules concise and actionable. Do not assume IDE-specific syntax without checking the installed Antigravity version.

Suggested rules:
- Implement one vertical slice at a time.
- Never put secrets in source control or browser bundles.
- Validate all API inputs and AI outputs.
- Require ownership checks on user data.
- Add tests for business rules, safety and schedule idempotency.
- Update docs when APIs, schemas or architecture change.
- Require explicit review for health, consent, image and deletion changes.
