# Deployment Guide

**Version:** 2.0

## 1. Environments

Maintain separate development, staging and production environments with isolated databases, object storage buckets, credentials and provider keys.

## 2. Services

- Web: Next.js deployment (e.g. Vercel).
- AI API: FastAPI deployment (e.g. Render/Railway).
- Worker: scheduled guidance and async image generation worker.
- Database: MongoDB Atlas.
- Media: private S3-compatible storage.
- Monitoring: error tracking and structured metrics.

## 3. Configuration

Typical server-side variables:
- `MONGODB_URI`
- `AUTH_SECRET`
- `AI_SERVICE_BASE_URL`
- `AI_SERVICE_AUTH_SECRET`
- `LLM_PROVIDER_API_KEY`
- `VISION_PROVIDER_API_KEY`
- `IMAGE_PROVIDER_API_KEY`
- `OBJECT_STORAGE_ENDPOINT`
- `OBJECT_STORAGE_BUCKET`
- `OBJECT_STORAGE_ACCESS_KEY`
- `OBJECT_STORAGE_SECRET_KEY`
- `SCHEDULER_SECRET`
- `SENTRY_DSN`

Never expose secrets through `NEXT_PUBLIC_*` variables.

## 4. Deployment sequence

1. Provision database and private storage.
2. Configure secrets and network access.
3. Run database migrations/index setup.
4. Deploy FastAPI.
5. Deploy worker/scheduler.
6. Deploy Next.js.
7. Verify service authentication and health checks.
8. Run smoke tests for login, module selection, AI request, upload and deletion.
9. Enable scheduled jobs only after idempotency and timezone tests pass.

## 5. Monitoring

Monitor:
- API latency/error rates.
- AI provider failures and latency.
- Token/image generation costs.
- Queue depth and job age.
- Duplicate job prevention.
- Upload failures.
- Database performance.
- Consent and deletion workflow errors.

## 6. Backup and recovery

- Enable managed database backups.
- Define recovery point and recovery time objectives.
- Test restore procedures.
- Document object storage versioning/lifecycle.
- Reconcile deletion requests with backup retention policy.
- Keep incident and rollback runbooks.
