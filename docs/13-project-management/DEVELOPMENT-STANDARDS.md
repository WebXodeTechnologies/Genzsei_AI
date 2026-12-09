# Development Standards

**Version:** 2.0

## 1. Repository standards

- Use a monorepo with `apps/web` and `apps/ai-service`.
- Keep shared API contracts versioned.
- Use feature/domain folders.
- Keep environment files out of source control.
- Maintain `.editorconfig`, Prettier, ESLint and Python formatting/linting.

## 2. TypeScript and Next.js

- Enable strict TypeScript.
- Validate incoming payloads with Zod.
- Keep server-only code and secrets out of client bundles.
- Centralise authentication and ownership checks.
- Keep route handlers thin; put business logic in services.
- Use accessible reusable components.

## 3. Python and FastAPI

- Type all service boundaries.
- Use Pydantic request/response models.
- Keep provider adapters separate from domain modules.
- Add unit tests for safety and validation.
- Use async I/O where appropriate.
- Never trust raw model output.

## 4. Database

- Use Mongoose schemas and explicit indexes.
- Include ownership fields and timestamps.
- Review schema changes and deletion semantics.
- Avoid unbounded embedded arrays.
- Add migration/backfill scripts for breaking changes.

## 5. AI-specific rules

- Version prompts and output schemas.
- Keep authoritative facts outside model memory.
- Use least-context retrieval.
- Validate structured outputs.
- Track provider/model usage.
- Require tests for prompt, model or safety changes.
- Label generated imagery.
- Never allow an LLM to execute arbitrary database mutations.

## 6. Git and review

- Use feature branches and small pull requests.
- Require review for authentication, consent, health, image storage, AI safety and deletion changes.
- CI must run lint, type checks, tests and build.
- Update documentation for API/schema/architecture changes.
- Never commit secrets or real user health/photo data.
