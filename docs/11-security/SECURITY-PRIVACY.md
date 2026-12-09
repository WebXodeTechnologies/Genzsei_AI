# Security, Privacy and Safety Specification

**Version:** 2.0

## 1. Data classification

Treat the following as sensitive:
- Face/body photographs and reference images that may include people.
- Health records, injuries, conditions and body measurements.
- Dietary restrictions and other personal preferences.
- AI conversations that contain sensitive information.
- Generated visuals linked to an identifiable user.

## 2. Consent and transparency

- Obtain explicit, purpose-specific consent before personal photo analysis.
- Explain which data is sent to external AI providers.
- Provide separate controls for image analysis and image generation where appropriate.
- Allow consent revocation.
- Record consent version, purpose and timestamp.
- Do not use user images to train models unless a separate, explicit and legally valid opt-in exists.
- Provide clear retention and deletion information.

## 3. Access control

- Authenticate every private request.
- Verify document ownership on every read/write.
- Use least-privilege service credentials.
- Keep AI provider keys server-side.
- Use short-lived signed URLs for private assets.
- Protect internal FastAPI endpoints with service authentication.
- Rate-limit login, uploads, AI calls and generation endpoints.

## 4. Image and upload security

- Allowlist MIME types and validate file signatures.
- Enforce size and dimension limits.
- Generate storage keys server-side.
- Strip unnecessary metadata where appropriate.
- Scan uploads where supported.
- Store privately.
- Do not trust image metadata or embedded instructions.
- Treat image contents and OCR text as untrusted input.
- Track derived assets so deletion can propagate.

## 5. AI and health safety

- No diagnosis, prescriptions or treatment decisions.
- No unsafe calorie deficits, crash diets or dangerous exercise advice.
- Respect allergies, injuries and declared constraints.
- Communicate uncertainty and distinguish estimates from measurements.
- Refer concerning symptoms to qualified clinicians.
- No identity recognition, personality inference, protected-trait inference or attractiveness scoring from images.
- No shame-based or coercive language.
- Generated looks are illustrative, not guarantees.

## 6. Retention and user control

- Document retention for uploads, generated assets, chat history, logs and backups.
- Support user export and deletion.
- Deletion workflow must cover database records, object storage and derived outputs.
- Understand provider retention terms and provide deletion requests where supported.
- Keep backups encrypted and access restricted; define expiry and deletion reconciliation.

## 7. Logging and audit

Log request IDs, actor IDs, operation types, status and timing. Do not log raw images, tokens, passwords, full prompts containing sensitive data or health records. Audit consent changes, sensitive asset access, exports and deletion actions.

## 8. Operational security

- Use managed secrets.
- Rotate credentials.
- Patch dependencies.
- Separate dev/staging/prod.
- Encrypt in transit and at rest.
- Configure backups and restore tests.
- Maintain incident response and breach notification procedures appropriate to applicable law.

This document is an engineering baseline, not legal advice. Review applicable privacy, consumer, health-data and AI laws in each launch jurisdiction before production.
