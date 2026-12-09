# Business Requirements Document (BRD)

**Version:** 2.0

## 1. Executive summary

EVOLVE is a modular, AI-powered personal transformation platform for adults aged 18 and above. It helps people make informed, personalised improvements across personality development, grooming, fitness, exercise, nutrition, fashion and lifestyle.

People currently collect advice from disconnected fitness apps, social media pages, Pinterest boards, videos and blogs. They often cannot tell which advice is relevant to their goals, preferences, body, budget, lifestyle or constraints. EVOLVE brings the planning and guidance experience into one place.

Users choose the modules they want. The platform provides on-demand AI assistance and, when enabled, proactive daily and weekly guidance. Users can submit reference images for analysis and request illustrative visualisations of possible fashion or grooming looks.

EVOLVE is personal-first and should be architected so it can later support a multi-user SaaS offering.

## 2. Business problem

- Advice is fragmented across multiple platforms.
- Generic plans often ignore individual context.
- Users struggle to assess whether trends and reference looks suit their preferences.
- Users find it difficult to turn inspiration into practical steps.
- Progress across health, fitness, appearance and habits is disconnected.
- Users need a continuous feedback loop rather than a one-time recommendation.

## 3. Product opportunity

Create a single personal guidance platform that:
1. Understands the user's declared profile, goals and constraints.
2. Lets users activate only the areas they want to work on.
3. Converts inspiration and goals into actionable recommendations.
4. Supports both user-initiated and scheduled guidance.
5. Tracks progress and helps users revise plans.

## 4. Target market and eligibility

**Primary audience:** Adults aged 18+ seeking practical personal improvement.

The experience is unisex and available to people of all genders. Recommendations must be based on the user's goals, stated preferences, measurements where relevant, context and consent—not rigid gender assumptions.

The product must implement an age eligibility gate. Users under 18 are not within the product's target audience.

## 5. Business objectives

| ID | Objective | Outcome |
|---|---|---|
| BO-01 | Centralise personal improvement | One platform for selected modules |
| BO-02 | Personalise recommendations | Guidance based on relevant user context |
| BO-03 | Support independent goals | Users can activate/deactivate modules independently |
| BO-04 | Improve consistency | Scheduled plans, check-ins and habit tracking |
| BO-05 | Make inspiration actionable | Image analysis and personalised styling guidance |
| BO-06 | Improve fitness and nutrition planning | Safe, editable, preference-aware plans |
| BO-07 | Improve personal presentation | Grooming and fashion recommendations |
| BO-08 | Measure outcomes | Historical progress and review reports |

## 6. Scope

### In scope
- Adult registration, authentication and profile management.
- Module selection and individual goal management.
- Fitness and body metrics tracking.
- Exercise and workout plans.
- Nutrition and meal planning for vegetarian, non-vegetarian and eggetarian preferences, plus allergies and other restrictions.
- Grooming and appearance guidance.
- Fashion trend discovery and personalised styling.
- Personality development and lifestyle habits.
- Reference-image analysis.
- AI-generated illustrative fashion/grooming look visualisations.
- On-demand AI coach.
- Scheduled daily/weekly plans, reminders and reviews.
- Progress analytics, feedback, data export and deletion.

### Out of scope for initial releases
- Medical diagnosis, prescriptions or treatment.
- Emergency medical services.
- Automated purchasing or transactions.
- Social network, public leaderboards or public body-image comparisons.
- Custom foundation-model training.
- Complex wearable integrations.
- Guaranteed virtual try-on or exact prediction of a person's future appearance.

## 7. Business model constraints

- Keep initial infrastructure and AI costs low.
- Start with a personal-first deployment but avoid hard-coded single-user assumptions.
- Use paid/stronger models only when needed.
- Keep AI calls and image generation subject to quotas and user controls.
- Preserve privacy of personal images and health-related information.
- Support responsive mobile and desktop browser experiences.

## 8. Success measures

Initial targets are hypotheses to validate, not existing performance claims.

| Metric | Initial target |
|---|---|
| Onboarding completion | 80–90% of users who start onboarding |
| At least one module activated | 80% of completed profiles |
| First plan generated | 70% of users who activate a module |
| Weekly plan review | 60% of users with scheduled guidance enabled |
| Recommendation feedback | Feedback control available on every recommendation |
| Image analysis completion | Track success/error and user usefulness rating |
| User retention | Establish baseline before setting a fixed target |

Track usefulness and safety, not just engagement. Avoid optimising for excessive daily usage or body-image anxiety.

## 9. Key stakeholders

- Product owner: defines priorities and approves scope.
- End users: provide goals, preferences and feedback.
- Engineering: implements web, API, data and AI services.
- Security/privacy reviewer: reviews sensitive-data handling.
- Qualified health professionals: consulted for health-related content and safety review where appropriate.

## 10. Business assumptions and dependencies

- Users will provide enough declared information to support useful personalisation.
- Image analysis quality depends on image quality, model capability and the task.
- Trend discovery requires a reliable, lawful source strategy and freshness metadata.
- Scheduled guidance requires a background job/queue mechanism and notification preferences.
- AI provider terms, retention policies and image-processing conditions must be reviewed before production.
