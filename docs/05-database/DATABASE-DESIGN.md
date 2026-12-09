# MongoDB Database Design

**Version:** 2.0  
**Database:** `evolve_db`

## 1. Design rules

- Use ObjectIds and timestamps.
- Every user-owned document includes `userId`.
- Enforce ownership in the application service layer.
- Index frequent user/date/status lookups.
- Avoid unbounded arrays for historical records.
- Store measurements with units and timestamps.
- Store consent purpose, policy version and timestamp.
- Store AI provenance and approval state.
- Do not store binary image data in ordinary MongoDB documents; use private object storage and metadata references.
- Define retention/deletion behaviour before production.

## 2. Collections

| Collection | Purpose |
|---|---|
| users | Account, authentication and adult eligibility status |
| user_profiles | Personal details, measurements summary and preferences |
| module_settings | Activated modules and module preferences |
| user_goals | Goals per module |
| body_metrics | Dated body measurements |
| health_records | Optional health documents and metadata |
| diet_plans | Nutrition plans and versions |
| food_items | Food reference data and provenance |
| food_logs | Consumed meals and quantities |
| workout_plans | Workout schedules and versions |
| exercises | Exercise reference library |
| workout_logs | Completed workout records |
| grooming_plans | Grooming routines and preferences |
| fashion_profiles | Style preferences, budget and wardrobe context |
| personality_plans | Development goals and activities |
| habits | User-defined habits |
| habit_logs | Habit completion history |
| transformation_plans | Optional cross-module roadmap references |
| scheduled_guidance | Cadence, timezone and preferences |
| guidance_jobs | Idempotent scheduled job execution records |
| daily_tasks | Generated actionable tasks |
| ai_conversations | Conversation metadata and messages |
| ai_recommendations | Structured outputs, provenance and approval |
| media_assets | Private uploaded/generated asset metadata |
| trend_items | Curated trend/inspiration items with source metadata |
| progress_reports | Weekly/monthly summaries |
| notification_preferences | Channel, quiet hours and opt-in state |
| audit_events | Sensitive operation audit trail |

## 3. Important document shapes

### module_settings
```json
{
  "userId": "ObjectId",
  "modules": {
    "personality": {"enabled": false},
    "grooming": {"enabled": true},
    "fitness": {"enabled": true},
    "workouts": {"enabled": true},
    "nutrition": {"enabled": true},
    "fashion": {"enabled": true},
    "lifestyle": {"enabled": false}
  },
  "updatedAt": "Date"
}
```

### user_goals
```json
{
  "userId": "ObjectId",
  "module": "fitness",
  "title": "Improve general fitness",
  "description": "User-defined goal",
  "target": {"value": 75, "unit": "kg"},
  "status": "active",
  "startDate": "Date",
  "targetDate": null,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```
The numeric target above is illustrative only; application validation and safety rules must determine whether a goal is appropriate.

### media_assets
```json
{
  "userId": "ObjectId",
  "storageKey": "private/object/key",
  "assetType": "reference_image",
  "purpose": "fashion_analysis",
  "consent": {
    "granted": true,
    "consentVersion": "image-consent-v1",
    "grantedAt": "Date"
  },
  "mimeType": "image/jpeg",
  "status": "active",
  "createdAt": "Date",
  "deleteRequestedAt": null
}
```

### ai_recommendations
```json
{
  "userId": "ObjectId",
  "module": "fashion",
  "kind": "image_analysis",
  "status": "proposed",
  "inputAssetIds": ["ObjectId"],
  "output": {},
  "modelProvider": "provider-name",
  "modelId": "model-name",
  "createdAt": "Date",
  "approvedAt": null,
  "feedback": null
}
```

### scheduled_guidance
```json
{
  "userId": "ObjectId",
  "module": "fitness",
  "enabled": true,
  "cadence": "daily",
  "localTime": "07:00",
  "timezone": "Asia/Kolkata",
  "quietHours": {"start": "22:00", "end": "07:00"},
  "notificationEnabled": true,
  "updatedAt": "Date"
}
```

## 4. Index recommendations

- `user_profiles`: unique `{ userId: 1 }`
- `module_settings`: unique `{ userId: 1 }`
- `user_goals`: `{ userId: 1, module: 1, status: 1 }`
- `body_metrics`: `{ userId: 1, recordedAt: -1 }`
- `food_logs`: `{ userId: 1, date: -1 }`
- `workout_logs`: `{ userId: 1, completedAt: -1 }`
- `daily_tasks`: `{ userId: 1, dueAt: 1, status: 1 }`
- `guidance_jobs`: unique `{ idempotencyKey: 1 }`, plus `{ status: 1, runAt: 1 }`
- `media_assets`: `{ userId: 1, createdAt: -1 }`
- `ai_recommendations`: `{ userId: 1, module: 1, createdAt: -1 }`
- `trend_items`: `{ region: 1, category: 1, publishedAt: -1 }`

Review indexes against actual query patterns and data volume.

## 5. Data lifecycle

- Deactivating a module pauses new tasks; it does not erase its records.
- User deletion must cover database records, object storage, derived outputs and provider retention controls where available.
- Backups have a documented expiry window; deletion requests must be reconciled with backup lifecycle.
- AI conversation retention must be configurable and disclosed.
- Keep provenance for external trend content and food data.
