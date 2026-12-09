# System Architecture

**Version:** 2.0

## 1. Technology baseline

### Web application
- Next.js App Router, React and TypeScript strict mode.
- Tailwind CSS and shadcn/ui.
- React Hook Form and Zod.
- Recharts for progress visualisation.
- Mongoose for MongoDB access.

### AI service
- Python and FastAPI.
- Pydantic schemas.
- Provider abstraction for text and vision models.
- Background task integration for longer-running image generation and scheduled jobs.

### Data and infrastructure
- MongoDB Atlas.
- Private S3-compatible object storage or equivalent.
- Vercel or equivalent for web.
- Render/Railway or equivalent for FastAPI.
- Managed scheduler/queue or worker process.
- Sentry or equivalent monitoring.

## 2. Service boundaries

### Next.js application is the system of record boundary
Owns authentication, authorisation, user consent, CRUD, business rules, plan approval, scheduling preferences, task completion, data export/deletion and frontend aggregation.

### Python FastAPI is the AI capability boundary
Owns AI orchestration, prompt construction, provider calls, image analysis, image generation requests, recommendation generation, schema validation and AI safety checks. It does not independently become the source of truth for user records.

### MongoDB
Stores users, profiles, module settings, goals, plans, tasks, logs, assets metadata, AI conversations, recommendation history, schedules and audit events.

### Object storage
Stores private uploaded and generated assets. Use signed, short-lived access URLs. Avoid public buckets for personal images.

## 3. High-level request flow

1. Browser sends request to Next.js.
2. Next.js authenticates user and verifies ownership/consent.
3. Next.js validates request and builds minimal context.
4. If AI is needed, Next.js calls FastAPI over a private authenticated service channel.
5. FastAPI routes to a capability module and provider.
6. AI output is parsed into a Pydantic schema and checked.
7. Next.js applies application-level validation and persists accepted results.
8. Browser displays output and allows user feedback.

Never expose provider API keys in the browser.

## 4. Modular application structure

Suggested monorepo:

```text
evolve/
  apps/
    web/                  # Next.js App Router
      src/
        app/
        components/
        features/
        lib/
        models/
        hooks/
        providers/
        types/
    ai-service/           # FastAPI
      app/
        api/v1/
        core/
        schemas/
        services/
        modules/
          profile_analysis/
          personality/
          grooming/
          fitness/
          workouts/
          nutrition/
          fashion/
          lifestyle/
        ai/
          providers/
          prompts/
          context/
          orchestration/
          safety/
        tests/
  packages/
    api-contracts/
  docs/
  infrastructure/
```

Each AI module is initially a Python package/service class inside one deployable FastAPI service—not a separate microservice.

## 5. Proactive guidance architecture

- Store user schedule, timezone, quiet hours, module activation and notification preferences in MongoDB.
- A scheduler/worker finds due jobs.
- Worker creates an idempotent guidance job.
- Job loads minimal authorised context through application-owned services.
- AI generates a proposed daily plan, weekly review or check-in.
- Validate, store and dispatch notification if enabled.
- Track job status, retry count and provider usage.
- Users can pause or disable schedules at any time.

Do not rely on an in-process timer inside a serverless web instance for durable scheduling.

## 6. Image processing architecture

1. Web requests an upload authorization from Next.js.
2. User uploads to private object storage using a short-lived signed URL or server-mediated upload.
3. Backend records asset owner, purpose, consent version and retention metadata.
4. Analysis request verifies consent and asset ownership.
5. Backend passes a temporary asset reference to the vision provider.
6. Provider output is schema-validated and safety-checked.
7. Optional visual generation runs asynchronously and stores output privately.
8. User can view, save or delete assets.

Do not use personal face/body images to infer identity, protected traits, personality, medical diagnosis or attractiveness scores.

## 7. Cross-module context

A central context builder retrieves only fields needed for the requested module. Example: fashion requests may use style preferences, budget, occasion, climate and user-approved sizing/fit preferences; they should not automatically receive health records. Fitness requests may use relevant activity, equipment and user-declared limitations.

## 8. Reliability and cost

- Provider abstraction avoids lock-in.
- Apply request quotas and per-user rate limits.
- Cache only non-sensitive reusable reference data.
- Use deterministic code for arithmetic and rule checks.
- Use asynchronous jobs for slow generation.
- Add timeouts, bounded retries and circuit breakers.
- Record provider, model, latency, token/image usage and estimated cost without logging private prompts or images.
