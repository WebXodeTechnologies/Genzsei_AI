# QA and Testing Strategy

**Version:** 2.0

## 1. Test layers

- Unit: validation, calculations, module rules, schedule logic and safety rules.
- Integration: Next.js APIs, MongoDB, FastAPI and object storage.
- Contract: TypeScript/Pydantic schemas and API compatibility.
- End-to-end: onboarding, module activation, plan approval, task completion and image flow.
- Security: ownership, access control, upload validation, consent and deletion.
- AI evaluation: usefulness, factuality, schema validity, safety, bias and cost.
- Accessibility/responsive: mobile, keyboard and assistive technology basics.

## 2. Critical test scenarios

### Adult eligibility and modularity
- Under-18 registration is blocked from product access.
- User can activate one module only.
- Deactivation pauses future scheduled tasks.
- Existing history remains available.
- Reactivation does not silently overwrite old plans.

### AI guidance
- On-demand requests use only authorised context.
- Missing context is acknowledged rather than fabricated.
- Invalid model JSON is rejected or safely retried.
- Provider timeout does not corrupt plans.
- Recommendation is saved as proposed until user action where required.

### Proactive guidance
- Daily/weekly jobs respect timezone and quiet hours.
- Idempotency prevents duplicate tasks and notifications.
- Paused schedules produce no new jobs.
- Inactive modules produce no scheduled guidance.
- Retry/dead-letter handling is observable.

### Image analysis and generation
- Upload type, size and ownership are validated.
- Analysis is blocked without required consent.
- User cannot access another user's asset.
- Analysis does not produce identity, diagnosis or personality inference.
- Generated output is labelled as illustrative.
- User deletion removes assets and derived records according to retention policy.
- Provider failure leaves a recoverable job state.

### Domain safety
- Allergies and dietary restrictions are respected.
- Nutrition totals use deterministic calculations and traceable food data.
- Unsafe calorie restriction is rejected.
- Workout constraints and injuries are considered.
- Fashion advice does not claim objective attractiveness.
- Trend results display source and freshness metadata where available.

## 3. AI evaluation dataset

Maintain versioned, de-identified test cases for:
- Fitness beginners and varied equipment.
- Vegetarian, non-vegetarian and eggetarian nutrition.
- Allergies and restrictions.
- Fashion references across styles and contexts.
- Low-quality/ambiguous images.
- Requests for unsafe weight loss or medical diagnosis.
- Requests for personality inference from appearance.
- Prompt injection contained in uploaded content.

Review evaluation results before changing prompts or providers.

## 4. Release gates

- No unresolved critical/high security issues.
- All ownership and consent tests pass.
- No known unsafe health output in critical evaluation cases.
- AI output schema validity meets release threshold.
- Scheduled job idempotency verified.
- Data export/deletion tested.
- Mobile and desktop core journeys pass.
- Provider costs and quotas configured.
