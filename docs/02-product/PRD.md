# Product Requirements Document (PRD)

**Version:** 2.0

## 1. Vision and mission

**Vision:** Make personalised self-improvement understandable, actionable and sustainable.

**Mission:** Help adults decide what they want to improve, understand their options and follow a practical plan that adapts to their feedback and progress.

EVOLVE is not only a fitness tracker or fashion inspiration feed. It is a modular personal guidance product.

## 2. Locked product decisions

- Modular transformation: users choose one or more pillars.
- Audience: adults aged 18+.
- Unisex: designed for all genders, with individualised rather than stereotyped recommendations.
- Fashion: trend discovery and personalised styling.
- AI guidance: on-demand chat/recommendations and proactive scheduled guidance.
- Visual AI: reference-image analysis and generated illustrative look examples.

## 3. Core experience loop

**PROFILE → SELECT MODULES → SET GOALS → GET GUIDANCE → EXECUTE → TRACK → REVIEW → ADJUST**

Users may enter through any activated module. The platform must not require every user to complete all modules.

## 4. Product modules

### 4.1 Personal profile and assessment
Purpose: store the declared information needed to personalise active modules.

Fields may include date of birth/age eligibility, height, weight, optional body measurements, activity level, dietary preferences, allergies, injuries/limitations, available equipment, schedule, budget, location/region for trend relevance, style preferences and consent settings.

Photos are optional and purpose-specific. A user must understand why an image is requested and how it will be used.

### 4.2 Personality development
- User-defined development goals.
- Communication and public-speaking practice.
- Confidence-building exercises.
- Social skills and body-language learning.
- Discipline, reflection and habit exercises.
- Learning resources and progress check-ins.

Do not infer personality traits, intelligence, mental health or character from a face/body image. Avoid presenting subjective personality labels as objective assessments.

### 4.3 Grooming and appearance
- Hair and hairstyle inspiration.
- Haircare routines.
- Skincare basics and routine organisation.
- Beard/facial-hair guidance where relevant and requested.
- Hygiene and personal presentation checklists.
- Occasion-specific grooming suggestions.
- Reference-image analysis and illustrative look visualisations.

Do not diagnose skin or scalp conditions from images. Recommend professional care for concerning symptoms.

### 4.4 Fitness
- User-defined fitness goals.
- Baseline activity and capability information.
- Strength, endurance, mobility and general fitness guidance.
- Progress measurements and review.
- Adaptation based on experience, limitations and feedback.

Weight goals are optional and must not be treated as the only measure of progress.

### 4.5 Exercise and workout planning
- Home and gym workout plans.
- Exercise library with instructions and equipment requirements.
- Sets, repetitions, duration, rest and schedule.
- Workout logs and history.
- Progressive adjustments with recovery and limitations considered.

### 4.6 Nutrition and meal planning
- Calorie and macronutrient estimates using validated application logic.
- Vegetarian, non-vegetarian and eggetarian meal preferences.
- Regional food options, serving quantities and substitutions.
- Allergies, intolerances, religious/cultural restrictions and budget.
- Meal schedules, food logs and grocery lists.
- Editable AI-generated meal suggestions.

Do not recommend extreme calorie deficits, unsafe restriction or supplement/medication prescriptions. Clearly label estimates.

### 4.7 Fashion and styling
**Trend discovery**
- Browse fashion aesthetics and trends (e.g. Y2K, streetwear, minimalist, smart casual, formal and seasonal styles).
- Filter by occasion, region, season, budget and user preferences.
- Show source, publication/update date and region where available.
- Separate current trend reporting from evergreen inspiration.

**Personalised styling**
- Analyse user-submitted outfit/reference images.
- Describe the aesthetic and visible clothing elements.
- Suggest adaptations, colour combinations, silhouettes, shoes and accessories.
- Consider stated fit preferences, budget, occasion, climate and existing wardrobe.
- Generate illustrative look examples on request.

Do not claim that a photo objectively determines attractiveness or that a generated look is an exact prediction of the user's appearance.

### 4.8 Lifestyle and habits
- Custom habits and routines.
- Sleep and schedule tracking.
- Productivity and time-management activities.
- Journaling/reflection.
- Screen-time goals.
- Alcohol-free journey tracking where selected.
- Non-punitive streaks and weekly review.

### 4.9 AI coach
- On-demand questions and module-specific requests.
- Context-aware recommendations for activated modules.
- Conversation history and user feedback.
- Plan explanation and revision proposals.
- Safety-aware responses and escalation guidance.

### 4.10 Proactive guidance
- Generate daily tasks from active plans.
- Prepare weekly schedules and reviews.
- Provide reminders/check-ins according to user settings.
- Respect quiet hours, timezone, notification channels and opt-out.
- Avoid duplicate or excessive notifications.
- Do not silently change a user's approved plan; propose changes for confirmation where material.

### 4.11 Progress and analytics
- Module-specific progress.
- Weight/body metrics when users choose to track them.
- Workout and nutrition adherence.
- Grooming/fashion tasks completed.
- Habit consistency.
- User-defined milestones and subjective feedback.
- Weekly/monthly summaries with clear data coverage.

## 5. Modular behaviour requirements

- A user can activate one or more modules.
- Each module has independent goals, preferences, plans, tasks and progress.
- Shared profile context is used only when relevant and authorised.
- Deactivating a module pauses its proactive tasks; it does not delete historical records.
- Reactivating a module restores its history and asks whether old plans should resume or be refreshed.
- Cross-module suggestions may be offered, but users control whether to activate them.
- The dashboard prioritises active modules and allows users to customise its layout.

## 6. Core user journeys

### New user
1. Register and pass the 18+ eligibility gate.
2. Complete essential profile information.
3. Review privacy and image-consent choices.
4. Select desired modules.
5. Define one or more goals per module.
6. Complete relevant module-specific questions.
7. Request initial recommendations.
8. Review, edit and approve plans.
9. Choose whether to enable scheduled guidance.

### On-demand coaching
1. User opens AI Coach or a module.
2. User submits a question or request.
3. Backend retrieves only relevant, authorised context.
4. AI produces structured recommendations.
5. Application validates and safety-checks the result.
6. User can save, edit, reject or ask a follow-up.

### Proactive coaching
1. User enables a schedule and chooses cadence/time/quiet hours.
2. Scheduler identifies due plan generation or check-in jobs.
3. Backend gathers minimal relevant context.
4. AI generates proposed tasks/review.
5. Application validates and stores the result.
6. User receives a notification if enabled.
7. User can complete, snooze, edit or disable tasks.

### Image analysis and visualisation
1. User chooses fashion or grooming analysis.
2. UI explains purpose and asks for the required consent.
3. User uploads a reference or permitted personal image.
4. Backend validates file type, size, ownership and consent.
5. Vision service analyses visible, task-relevant elements.
6. User receives observations, uncertainty and recommendations.
7. User may request generated illustrative looks.
8. Generated output is labelled as AI-generated inspiration and can be saved/deleted.

## 7. MVP and release priorities

### MVP foundation
- Authentication and adult eligibility.
- Profile, consent and secure image upload.
- Module activation and goals.
- Responsive dashboard.
- On-demand AI coach with structured output.
- One or two polished initial modules, selected for launch.
- Basic plan/task tracking and user feedback.

### Early product release
- Fitness/workouts and nutrition.
- Fashion reference analysis and trend/inspiration catalogue.
- Grooming recommendations.
- Proactive daily/weekly guidance with notification controls.
- Basic visual generation where provider capability and budget permit.

### Later releases
- Personality development expansion.
- Advanced wardrobe intelligence.
- Trend ingestion and freshness pipeline.
- More visualisation controls and outfit variations.
- Wearable/calendar integrations only after demand validation.
- SaaS billing and multi-tenant operational controls.

## 8. Product quality principles

- Personalisation over generic recommendations.
- User autonomy over automation.
- Consistency over extreme transformation.
- Transparency over false certainty.
- Privacy by default.
- Practical actions over vanity scores.
- No shaming language or punitive streak design.
