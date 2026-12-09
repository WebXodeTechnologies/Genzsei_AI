# EVOLVE — Product & Engineering Documentation

**Version:** 2.0  
**Status:** Updated product blueprint and engineering baseline  
**Architecture:** Next.js + TypeScript + Tailwind CSS · MongoDB · Python + FastAPI  
**Audience:** Adults aged 18+  
**Product model:** Modular personal transformation platform  
**Last updated:** 2026-12-09

## Product definition

EVOLVE is a modular, AI-powered personal transformation platform for adults. Users choose the areas they want to improve—personality development, grooming, fitness, workouts, nutrition, fashion and lifestyle—and receive personalised guidance, practical plans and progress tracking.

The product combines two AI interaction modes:
- **On-demand guidance:** users ask the AI coach questions and request recommendations whenever they need them.
- **Proactive guidance:** EVOLVE prepares scheduled daily and weekly plans, check-ins, reminders and progress reviews, subject to user preferences and notification consent.

The visual experience supports both **image analysis** and **AI-generated look visualisations**. Users can submit fashion or grooming references for analysis and request illustrative alternatives. Generated images are inspiration, not guaranteed predictions of the user's actual appearance.

## Locked product decisions

| Decision | Baseline |
|---|---|
| Transformation model | Modular; each pillar can be activated independently |
| Audience | Adults 18+ |
| Gender | Unisex; recommendations are individualised, not stereotype-driven |
| Fashion | Trend discovery and personalised styling |
| AI guidance | On-demand coach plus proactive scheduled guidance |
| Image experience | Reference analysis plus generated visual examples |
| Product | Responsive web app; personal-first, SaaS-ready |
| Stack | Next.js/TypeScript/Tailwind, MongoDB, Python/FastAPI |

## Documentation map

1. `01-business/BRD.md` — business case, users, scope and outcomes
2. `02-product/PRD.md` — product vision, modules, user journeys and MVP
3. `03-requirements/SRS.md` — functional and non-functional requirements
4. `04-architecture/SYSTEM-ARCHITECTURE.md` — application and service boundaries
5. `05-database/DATABASE-DESIGN.md` — MongoDB collections and ownership
6. `06-api/API-DOCUMENTATION.md` — API resource and endpoint contracts
7. `07-ai/AI-ENGINEERING.md` — orchestration, scheduled guidance and image AI
8. `08-development/PHASE-WISE-DEVELOPER-GUIDE.md` — implementation sequence
9. `09-design/UI-UX-SPECIFICATION.md` — navigation and experience principles
10. `10-testing/QA-TESTING-STRATEGY.md` — test strategy and acceptance coverage
11. `11-security/SECURITY-PRIVACY.md` — privacy, consent and safety
12. `12-deployment/DEPLOYMENT-GUIDE.md` — environments and operations
13. `13-project-management/DEVELOPMENT-STANDARDS.md` — engineering standards
14. `13-project-management/PRODUCT-ROADMAP.md` — release sequencing
15. `13-project-management/RELEASE-ACCEPTANCE-CRITERIA.md` — release gates
16. `13-project-management/RISK-REGISTER.md` — product and technical risks
17. `DOCUMENT-CONTROL.md` — version and change control

## Baseline principles

- Users select and manage modules; no user is forced into a full transformation programme.
- Each module can function independently while sharing consented profile context.
- A user's plan, progress and preferences remain user-controlled and editable.
- Application code—not an LLM—is authoritative for identity, permissions, calculations and persistence.
- Use deterministic calculations for nutrition totals and other numeric outputs where possible.
- AI outputs are structured, validated, safety-checked and labelled with uncertainty.
- Personal images and health data are sensitive. Collect only what is needed and obtain explicit consent.
- No medical diagnosis, prescriptions, unsafe weight-loss advice, attractiveness scoring or identity recognition.
- Build one modular FastAPI AI service first; do not begin with multiple autonomous agents or microservices.

## Scope note

This is a product and engineering baseline, not a claim that every feature is already implemented. Release priorities are defined in the roadmap. API payloads, detailed validation limits, provider choices and legal compliance obligations must be finalised during implementation and jurisdictional review.
