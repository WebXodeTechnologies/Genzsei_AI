# API Documentation

**Version:** 2.0  
**Base path:** `/api/v1`

All endpoints require authentication unless explicitly marked public. Validate ownership, schema, module activation where applicable, consent, rate limits and request size.

## 1. Conventions

- JSON request/response bodies.
- ISO-8601 timestamps.
- Stable error shape: `{ "error": { "code": "...", "message": "...", "requestId": "..." } }`.
- Paginate historical collections.
- Use idempotency keys for scheduled jobs and retryable generation requests.
- AI responses return a recommendation/job identifier and status where generation is asynchronous.

## 2. Authentication and profile

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register and verify adult eligibility |
| POST | `/auth/login` | Login |
| POST | `/auth/logout` | Logout |
| GET | `/auth/session` | Current session |
| GET | `/profile` | Read profile |
| PUT/PATCH | `/profile` | Create/update profile |
| GET | `/profile/consents` | Read consent status |
| POST | `/profile/consents` | Grant/update purpose-specific consent |
| DELETE | `/profile/consents/:id` | Revoke consent |

## 3. Modules and goals

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/modules` | List module states |
| PATCH | `/modules/:moduleKey` | Activate/deactivate module |
| GET | `/goals` | List goals |
| POST | `/goals` | Create goal |
| PATCH | `/goals/:id` | Update goal |
| DELETE | `/goals/:id` | Archive/delete goal |

Valid module keys: `personality`, `grooming`, `fitness`, `workouts`, `nutrition`, `fashion`, `lifestyle`.

## 4. Domain APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | `/health/metrics` | Read/add body metrics |
| GET | `/health/history` | Historical metrics |
| GET/POST | `/nutrition/food-logs` | Read/create food logs |
| GET | `/nutrition/foods` | Search food reference data |
| GET/POST | `/nutrition/plans` | Read/create meal plans |
| PATCH | `/nutrition/plans/:id` | Edit plan |
| GET | `/fitness/exercises` | Exercise library |
| GET/POST | `/fitness/plans` | Read/create workout plans |
| PATCH | `/fitness/plans/:id` | Edit workout plan |
| POST | `/fitness/logs` | Record completed workout |
| GET/POST | `/grooming/plans` | Read/create grooming routines |
| GET/POST | `/fashion/preferences` | Read/update styling preferences |
| GET | `/fashion/trends` | Browse trend catalogue |
| GET/POST | `/personality/plans` | Read/create development plans |
| GET/POST | `/habits` | Read/create habits |
| POST | `/habits/:id/logs` | Record habit completion |

## 5. AI APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/ai/chat` | On-demand AI coach |
| POST | `/ai/recommendations` | Generate module recommendation |
| POST | `/ai/nutrition/plan` | Propose meal plan |
| POST | `/ai/workouts/plan` | Propose workout plan |
| POST | `/ai/grooming/analyze` | Grooming reference analysis |
| POST | `/ai/fashion/analyze` | Fashion reference analysis |
| POST | `/ai/images/generate` | Generate illustrative look |
| GET | `/ai/jobs/:jobId` | Poll async generation status |
| POST | `/ai/recommendations/:id/feedback` | Rate/correct recommendation |
| POST | `/ai/recommendations/:id/approve` | Approve/save proposal |

### Example: request fashion analysis
```json
{
  "assetId": "ASSET_OBJECT_ID",
  "occasion": "casual",
  "budget": {"amount": 5000, "currency": "INR"},
  "preferences": ["Y2K", "streetwear"]
}
```

### Example: request illustrative visualisation
```json
{
  "analysisId": "RECOMMENDATION_OBJECT_ID",
  "variation": "Y2K streetwear",
  "outputCount": 2
}
```
The service must verify asset ownership and consent. It must not imply exact likeness or guaranteed fit.

## 6. Proactive guidance APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/guidance/schedules` | List schedules |
| POST | `/guidance/schedules` | Create schedule |
| PATCH | `/guidance/schedules/:id` | Change cadence/preferences |
| POST | `/guidance/schedules/:id/pause` | Pause |
| POST | `/guidance/schedules/:id/resume` | Resume |
| GET | `/guidance/tasks` | List generated tasks |
| POST | `/guidance/tasks/:id/complete` | Complete task |
| POST | `/guidance/tasks/:id/snooze` | Snooze task |
| POST | `/guidance/tasks/:id/dismiss` | Dismiss task |
| GET | `/progress/summary` | Progress summary |
| GET | `/progress/reports` | Weekly/monthly reports |

## 7. Internal FastAPI endpoints

FastAPI should expose service-to-service endpoints only, protected by service authentication:
- `POST /internal/v1/coach/respond`
- `POST /internal/v1/recommendations/generate`
- `POST /internal/v1/images/analyze`
- `POST /internal/v1/images/generate`
- `POST /internal/v1/guidance/compose`

Do not expose internal endpoints directly to unauthenticated browsers. Keep provider credentials only in server-side secret storage.
