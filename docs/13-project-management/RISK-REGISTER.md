# Product and Engineering Risk Register

**Version:** 2.0

| Risk | Impact | Mitigation |
|---|---|---|
| Product scope expands across too many pillars | Delays and incomplete modules | Modular releases; prioritise complete vertical slices |
| Incorrect AI health/nutrition advice | User harm | Deterministic calculations, guardrails, professional escalation and evaluation |
| Unsafe workout recommendation | Injury risk | Collect constraints, use exercise rules, allow edits and include safety guidance |
| Image analysis overclaims | Misleading advice | Limit task scope, disclose uncertainty, prohibit sensitive inference |
| Generated visual is mistaken for prediction | Unrealistic expectations | Label as illustrative, explain limitations |
| Sensitive image exposure | Privacy harm | Private storage, consent, ownership checks, short-lived URLs and deletion |
| Provider retains uploaded data | Privacy/compliance risk | Review provider terms, minimise data, disclose and use deletion controls |
| Trend data is stale or fabricated | Loss of trust | Curated/licensed sources, source/date/region metadata and freshness checks |
| Proactive notifications become intrusive | User churn | Opt-in, cadence controls, quiet hours, pause and unsubscribe |
| Duplicate scheduled tasks | Poor experience/data errors | Idempotency keys, unique indexes and retry-safe jobs |
| AI cost grows unexpectedly | Financial risk | Quotas, budgets, cheaper model routing, async jobs and usage monitoring |
| Module context leaks across domains | Privacy risk | Context allowlists and tests for least-privilege retrieval |
| User under 18 accesses product | Safety/legal risk | Age gate, eligibility controls and review of applicable requirements |
| Plan changes erase user intent | Trust loss | Version plans, require confirmation for material changes |
| Single provider outage | Feature downtime | Provider abstraction, graceful degradation and retry strategy |
