# Software Requirements Specification (SRS)

**Version:** 2.0

## 1. System scope

EVOLVE is a responsive web application for adults 18+. It provides independently selectable personal-development modules, on-demand AI guidance, scheduled guidance, image analysis, illustrative image generation and progress tracking.

## 2. Functional requirements

### Identity and profile
- FR-001: Users shall register, authenticate, log out and manage sessions.
- FR-002: The system shall enforce an adult (18+) eligibility gate.
- FR-003: Users shall create and update a personal profile.
- FR-004: Users shall manage units, timezone, language and notification preferences.
- FR-005: Sensitive profile fields and images shall have purpose-specific consent controls.

### Modular product
- FR-010: Users shall activate and deactivate each product module independently.
- FR-011: Each active module shall support independent goals, preferences, plans and progress.
- FR-012: Deactivation shall pause scheduled activity without automatically deleting history.
- FR-013: Users shall be able to customise the dashboard to prioritise active modules.

### Plans and execution
- FR-020: Users shall request recommendations for an active module.
- FR-021: Users shall review, edit, approve, reject and archive generated plans.
- FR-022: Users shall track tasks, workouts, meals and habits as applicable.
- FR-023: Plan revisions shall preserve version/history metadata.
- FR-024: Material changes to approved plans shall require user confirmation.

### AI guidance
- FR-030: Users shall be able to chat with the AI coach on demand.
- FR-031: AI requests shall use only relevant, authorised user context.
- FR-032: AI output shall conform to module-specific schemas.
- FR-033: The application shall validate AI output and apply safety checks before display or persistence.
- FR-034: Users shall rate, correct or report recommendations.
- FR-035: The AI shall not autonomously modify authoritative profile facts or logs.

### Proactive guidance
- FR-040: Users shall opt in to scheduled daily/weekly guidance.
- FR-041: Users shall configure schedule, timezone, quiet hours and notification preferences.
- FR-042: The scheduler shall create due tasks/check-ins idempotently.
- FR-043: Users shall snooze, complete, dismiss or disable scheduled tasks.
- FR-044: Scheduled generation shall pause when its module is inactive or consent/preferences disallow it.

### Image AI
- FR-050: Users shall upload permitted fashion/grooming reference images.
- FR-051: Personal photo analysis shall require explicit, purpose-specific consent.
- FR-052: The system shall validate MIME type, file size, ownership and access permissions.
- FR-053: Image analysis shall return structured observations, recommendations and uncertainty.
- FR-054: Users shall request AI-generated illustrative look examples.
- FR-055: Generated visuals shall be labelled as AI-generated and not guaranteed predictions.
- FR-056: Users shall delete uploaded and generated assets subject to documented retention/backup rules.

### Domain modules
- FR-060: Nutrition shall support vegetarian, non-vegetarian and eggetarian preferences and restrictions.
- FR-061: Nutrition calculations shall use validated application logic and traceable data.
- FR-062: Workout plans shall consider declared equipment, experience and limitations.
- FR-063: Fashion discovery shall include trend source/date/region metadata when available.
- FR-064: Personality-development content shall be goal-based and shall not infer personality from appearance.
- FR-065: Grooming guidance shall be advisory and shall not diagnose conditions.

### Data and operations
- FR-070: Users shall view progress history and module-level summaries.
- FR-071: Users shall export and request deletion of personal data.
- FR-072: The system shall record audit events for sensitive operations.
- FR-073: The system shall track AI usage and provider cost by request category.

## 3. Non-functional requirements

- NFR-001: Responsive mobile, tablet and desktop UI.
- NFR-002: Authentication, authorization and ownership checks on every private resource.
- NFR-003: Strict input validation and output schema validation.
- NFR-004: Secure private image/document storage.
- NFR-005: No secrets or sensitive health/photo content in logs.
- NFR-006: AI calls must support timeout, retry policy, cancellation and graceful failure.
- NFR-007: Scheduled jobs must be idempotent and observable.
- NFR-008: Database queries must be indexed and paginated where appropriate.
- NFR-009: Data export/deletion and backup/restore procedures must be tested.
- NFR-010: Accessible navigation, keyboard operation and understandable error states.
- NFR-011: Provider calls must follow data minimisation and consent rules.
- NFR-012: AI features must disclose limitations and uncertainty.

Initial performance target: typical first-party dashboard API requests under 500 ms at p95 under expected early load, excluding external providers and cold starts. AI and image generation use asynchronous progress/loading states and explicit timeout handling.

## 4. Data integrity rules

- Application services own authoritative profile, goal, plan, task and progress data.
- AI-generated outputs are proposals until validated and accepted as appropriate.
- All user-owned documents include ownership and access checks.
- Historical measurements are append-oriented records with timestamps and units.
- Plan revisions retain provenance and version information.
- Scheduled jobs use stable idempotency keys to avoid duplicate tasks or notifications.
