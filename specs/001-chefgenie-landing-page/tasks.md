---
description: "Task list for ChefGenie Landing Page implementation"
---

# Tasks: ChefGenie Landing Page

**Input**: `specs/001-chefgenie-landing-page/spec.md`, `specs/001-chefgenie-landing-page/plan.md`
**Prerequisites**: Next.js frontend project scaffolding in `src/app` and `src/components`

**Tests**: Cypress E2E tests already exist for hero navigation, downloads, and contact form submission.

**Organization**: Tasks are grouped by user story so each story can be implemented and verified independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Review & Preparation

**Purpose**: Confirm the existing project state and identify immediate gaps before editing.

- [ ] T001 Review `src/app/page.tsx`, `src/app/layout.tsx`, and current landing page components for consistency with the spec.
- [ ] T002 Verify `src/components/SEO.tsx` is integrated or update `layout.tsx` metadata if not.
- [ ] T003 Confirm app store URLs and legal page routes (`/privacy`, `/terms`) and add placeholder pages if needed.
- [ ] T004 Validate current Tailwind/utility CSS usage in `src/styles/globals.css`.

---

## Phase 2: Foundational Cleanup

**Purpose**: Fix existing implementation gaps and ensure the homepage foundation is stable before feature work.

- [ ] T005 [P] Fix duplicate or invalid exports in `src/components/ContactForm.tsx`.
- [ ] T006 [P] Ensure `src/components/Header.tsx` anchors and mobile menu work correctly.
- [ ] T007 [P] Confirm `src/components/Footer.tsx` contains valid navigation and social links.
- [ ] T008 [P] Review and adjust global layout margins/padding in `src/app/layout.tsx` and `src/styles/globals.css`.
- [ ] T009 Update `src/components/SEO.tsx` or `src/app/layout.tsx` to include all required SEO meta tags.

**Checkpoint**: The page structure and shared layout are correct and ready for content completion.

---

## Phase 3: User Story 1 - Discover ChefGenie App (Priority: P1)

**Goal**: Make the homepage clearly explain ChefGenie with a strong hero and features section.

**Independent Test**: The homepage shows the hero heading, CTA buttons, and feature cards.

- [ ] T010 [P] [US1] Improve hero section copy and CTA button accessibility in `src/components/Hero.tsx`.
- [ ] T011 [P] [US1] Verify `Download Now` and `Learn More` buttons anchor to `#download` and `#features`.
- [ ] T012 [P] [US1] Enhance the mockup graphic and decorative elements for responsive display in `src/components/Hero.tsx`.
- [ ] T013 [P] [US1] Review feature cards in `src/components/Features.tsx` and update descriptions to match the spec.
- [ ] T014 [US1] Ensure the homepage composition in `src/app/page.tsx` includes `Hero`, `Features`, and subsequent sections in a logical order.
- [ ] T015 [US1] Confirm that the hero and features sections render correctly on mobile, tablet, and desktop.

**Checkpoint**: User Story 1 should be visually complete and functionally navigable.

---

## Phase 4: User Story 2 - Download the App (Priority: P2)

**Goal**: Provide clear app store download options with proper badges and device-aware guidance.

**Independent Test**: The download section displays both store links and a QR area.

- [ ] T016 [P] [US2] Replace placeholder app badges with final App Store and Google Play badge assets or a design-complete button style in `src/components/Downloads.tsx`.
- [ ] T017 [P] [US2] Verify the Apple App Store link in `src/components/Downloads.tsx` points to the correct `apps.apple.com` URL.
- [ ] T018 [P] [US2] Verify the Google Play Store link in `src/components/Downloads.tsx` points to the correct `play.google.com` URL.
- [ ] T019 [US2] Improve the QR code placeholder in `src/components/Downloads.tsx` with a real QR asset or styled instructional card.
- [ ] T020 [US2] Validate or refine device detection logic in `src/components/Downloads.tsx` so iOS and Android users see the appropriate highlight.

**Checkpoint**: User Story 2 should have a polished and correct download section.

---

## Phase 5: User Story 3 - Learn More and Engage (Priority: P3)

**Goal**: Enable visitors to learn about the team, see social proof, sign up, and submit feedback.

**Independent Test**: About, testimonials, newsletter, and contact form are present and functional.

- [ ] T021 [P] [US3] Confirm `src/components/About.tsx` covers mission, team story, and supporting stats.
- [ ] T022 [P] [US3] Review testimonials in `src/components/Testimonials.tsx` and ensure they support the core value proposition.
- [ ] T023 [P] [US3] Improve newsletter form behavior in `src/components/Newsletter.tsx`, including visible success feedback.
- [ ] T024 [US3] Fix the contact form submission UX in `src/components/ContactForm.tsx` and keep accessible labels, validation, and state handling.
- [ ] T025 [US3] Add or verify links for privacy policy and terms in `src/components/Footer.tsx`; create placeholder pages if they do not exist.
- [ ] T026 [US3] Ensure all section IDs (`#about`, `#contact`, `#download`, `#features`) are correct and anchor navigation works.

**Checkpoint**: User Story 3 should provide a full engagement journey.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, accessibility, performance, and release preparation.

- [ ] T027 [P] Run Cypress tests and update coverage for homepage navigation, downloads, and contact submission.
- [ ] T028 [P] Add a `cypress` script to `package.json` if missing, such as `cypress:run` or `cypress:open`.
- [ ] T029 [P] Audit keyboard navigation and focus states across the homepage.
- [ ] T030 [P] Confirm page metadata and social preview tags via `src/components/SEO.tsx` or `src/app/layout.tsx`.
- [ ] T031 [P] Optimize images and decorative assets to keep load times under 3 seconds.
- [ ] T032 [P] Update any placeholder UI assets or copy that remain in the page.
- [ ] T033 [P] Verify that the homepage is responsive at small, medium, and large breakpoints.
- [ ] T034 [P] Document the final implementation status in `specs/001-chefgenie-landing-page/spec.md` and `plan.md`.

---

## Dependencies & Execution Order

- Phase 1 is review/prep and can be completed immediately.
- Phase 2 must be completed before the feature sections are finalized.
- User Story phases (3–5) can run in parallel after Phase 2 if team capacity allows.
- Phase 6 is the final polish pass and should run after the main sections are complete.

## Notes

- Keep tasks specific to existing files in `src/components/` and `src/app/`.
- Use the current Cypress tests as the primary verification path for the landing page.
- Prefer small, reviewable changes rather than broad refactors in this migration.
