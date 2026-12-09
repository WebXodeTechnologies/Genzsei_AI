# AI Engineering Specification

**Version:** 2.0

## 1. Design philosophy

Use one central AI orchestration layer with specialised capability modules. Do not start with multiple autonomous agents. Keep deterministic calculations, application rules and authoritative user data outside the LLM.

AI has two interaction modes:
1. **On-demand:** user-initiated chat, analysis and plan generation.
2. **Proactive:** scheduled daily/weekly guidance, reminders, check-ins and progress reviews.

Image AI has two capabilities:
1. **Analysis:** understand visible, task-relevant elements in user-submitted references.
2. **Visualisation:** generate illustrative examples of possible styling/grooming directions.

## 2. Components

| Component | Responsibility |
|---|---|
| Orchestrator | Route request by module and task |
| Context Builder | Fetch minimal, authorised, consented context |
| Provider Adapter | Abstract text and vision model providers |
| Prompt Registry | Version prompts and system policies |
| Domain Engines | Fashion, grooming, nutrition, workouts, personality, lifestyle |
| Deterministic Calculators | Nutrition and other validated numeric logic |
| Output Validator | Parse Pydantic schemas and enforce constraints |
| Safety Layer | Apply domain-specific guardrails |
| Job Worker | Run asynchronous generation and scheduled jobs |
| Evaluation Harness | Test quality, safety, latency and cost |

## 3. Request lifecycle

1. Authenticate and authorise request in Next.js.
2. Verify module activation and relevant consent.
3. Retrieve minimal context for the task.
4. Classify request and choose capability/provider.
5. Run deterministic calculations when required.
6. Invoke provider with bounded context.
7. Parse structured output.
8. Validate domain constraints and safety.
9. Return proposal to Next.js.
10. Persist only through application services and according to user action/retention policy.
11. Capture feedback and cost metadata.

## 4. Structured output

Each capability should have a Pydantic response schema. Common fields:
- `module`
- `summary`
- `recommendations[]`
- `steps[]`
- `assumptions[]`
- `limitations[]`
- `confidence_or_uncertainty`
- `safety_notes[]`
- `source_references[]` where applicable
- `requires_user_confirmation`

Never trust free-form model output as a database command.

## 5. Context and memory

Short-term context: current conversation and recent relevant messages.

Long-term structured context: user-approved preferences, goals, dietary restrictions, equipment, plans and progress.

Authoritative facts live in MongoDB. Do not rely solely on chat history. Do not send complete user histories to providers. Context is module-scoped and permission-aware.

## 6. Proactive guidance engine

- User opts in and selects daily/weekly cadence.
- Schedule stores local time and IANA timezone.
- Worker creates a due job using an idempotency key.
- Context Builder loads only active module data and recent progress.
- AI creates proposed tasks or a review.
- Validator checks task count, duration, safety and module relevance.
- Save tasks and dispatch notifications only if allowed.
- Respect quiet hours, pause state, notification opt-out and module deactivation.
- Do not generate repeated tasks for the same period.
- Do not materially change an approved plan without user confirmation.

Failure handling: bounded retries, dead-letter/error state, user-visible retry option and operational alerting. A failed AI job must not block normal app usage.

## 7. Image analysis

### Input controls
- Verify asset ownership and consent.
- Accept only supported image formats and size limits.
- Strip unnecessary metadata where appropriate.
- Treat uploaded content as untrusted.
- Avoid retaining temporary provider copies longer than necessary.

### Allowed task scope
- Describe visible clothing items, styling elements, colour combinations and grooming references.
- Identify broad style aesthetics as suggestions.
- Offer practical adaptations based on declared preferences and constraints.
- Explain uncertainty when image quality or context is insufficient.

### Prohibited or disallowed inferences
- Identity recognition or matching a person to an identity.
- Personality, intelligence, character or mental-health inference from appearance.
- Medical diagnosis from face, skin, hair or body images.
- Objective attractiveness, worth or body-rating scores.
- Precise body-fat or health-status estimates from a photo.

## 8. Image generation / visualisation

- Generate examples of outfits, colour palettes, hairstyles or grooming directions.
- Prefer generic illustrative models/mannequins or user-approved reference handling according to provider policy.
- Clearly label output as AI-generated inspiration.
- Never promise exact likeness, exact fit, exact body outcome or guaranteed suitability.
- Keep original uploaded image and generated output separately identifiable.
- Provide regeneration and deletion controls.
- Apply usage quotas and cost limits.

## 9. Fashion trends

Trend data must not be invented by the LLM. Use curated or licensed sources, store source URL/name, region, category, publication/update time and retrieval time. Display freshness. If source evidence is unavailable, label content as general inspiration rather than a current trend.

## 10. Safety

- No medical diagnosis or prescriptions.
- No extreme calorie restriction or unsafe weight-loss advice.
- Respect allergies, injuries, dietary and cultural restrictions.
- Distinguish measured facts, user-provided facts, estimates and model suggestions.
- Recommend a qualified professional for concerning health symptoms or specialised needs.
- Avoid shame, coercion, body shaming and punitive motivational language.
- Provide explanations and user control over recommendations.

## 11. Cost and provider strategy

- Begin with existing hosted LLM/vision/image APIs.
- Keep provider adapters replaceable.
- Use smaller/cheaper models for classification and simple transformations.
- Use stronger models only for complex reasoning.
- Use deterministic code for arithmetic.
- Set per-user and global quotas.
- Record provider/model, latency, token/image usage and estimated cost.
- Cache only safe, reusable, non-personal reference information.
- Make image generation opt-in due to cost.
