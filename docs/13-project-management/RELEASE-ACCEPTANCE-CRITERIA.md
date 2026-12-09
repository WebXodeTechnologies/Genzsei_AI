# Release Acceptance Criteria

**Version:** 2.0

## Product baseline
- [ ] Product is explicitly positioned as modular.
- [ ] Adult (18+) eligibility is enforced.
- [ ] Users can select one or multiple modules.
- [ ] Module deactivation pauses scheduled activity without deleting history.
- [ ] Unisex experience avoids gender stereotypes.

## Identity and data
- [ ] Authentication and session management work.
- [ ] Profile fields validate correctly.
- [ ] Consent is purpose-specific and revocable.
- [ ] Private assets enforce ownership.
- [ ] Export and deletion workflows are tested.

## AI guidance
- [ ] On-demand AI coach works.
- [ ] Relevant authorised context only is supplied.
- [ ] Structured outputs validate.
- [ ] Safety checks block unsafe or prohibited outputs.
- [ ] User can edit, reject and provide feedback.
- [ ] Proactive guidance can be enabled/disabled and configured.
- [ ] Scheduled jobs respect timezone, quiet hours and idempotency.

## Image experience
- [ ] Reference-image analysis works for supported tasks.
- [ ] Personal image analysis requires consent.
- [ ] Image generation is opt-in and quota-controlled.
- [ ] Generated images are labelled as illustrative.
- [ ] No identity, diagnosis, personality or attractiveness inference.
- [ ] Asset deletion propagates to derived assets and records according to policy.

## Domain quality
- [ ] Nutrition supports declared diet preferences and restrictions.
- [ ] Nutrition calculations use validated application logic.
- [ ] Workout plans account for equipment and limitations.
- [ ] Fashion trend content includes provenance/freshness where claimed.
- [ ] Progress reports use actual stored data and disclose gaps.

## Operational readiness
- [ ] Monitoring and alerting configured.
- [ ] Backups and restore tested.
- [ ] AI provider quotas/cost controls configured.
- [ ] Responsive and accessibility smoke tests pass.
- [ ] No unresolved critical/high security findings.
