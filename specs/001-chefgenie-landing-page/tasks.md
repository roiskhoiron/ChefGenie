---
description: "Task list for ChefGenie Landing Page implementation with interactive features"
---

# Tasks: ChefGenie Landing Page

**Input**: `specs/001-chefgenie-landing-page/spec.md`, `specs/001-chefgenie-landing-page/plan.md`
**Prerequisites**: Next.js frontend project scaffolding in `src/app` and `src/components`

**Tests**: Cypress E2E tests already exist for hero navigation, downloads, and contact form submission.

**Organization**: Tasks are grouped by implementation phases from plan.md, with user stories integrated where applicable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Phase 0: Animation Setup

**Purpose**: Establish animation infrastructure before implementing interactive features.

- [x] T001 Install Framer Motion library and verify compatibility with existing Tailwind setup
- [x] T002 [P] Create `src/hooks/useAnimations.ts` with custom hooks for scroll-triggered animations and micro-interactions
- [x] T003 [P] Configure reduced motion preferences using CSS `prefers-reduced-motion` media query
- [x] T004 [P] Set up animation performance monitoring and 60fps testing utilities
- [x] T005 Test baseline animation performance on target devices

---

## Phase 1: Review & Preparation

**Purpose**: Confirm the existing project state and identify immediate gaps before editing.

- [x] T006 Review `src/app/page.tsx`, `src/app/layout.tsx`, and current landing page components for consistency with the spec.
- [x] T007 Verify `src/components/SEO.tsx` is integrated or update `layout.tsx` metadata if not.
- [x] T008 Confirm app store URLs and legal page routes (`/privacy`, `/terms`) and add placeholder pages if needed.
- [x] T009 Validate current Tailwind/utility CSS usage in `src/styles/globals.css`.

---

## Phase 2: Foundational Cleanup

**Purpose**: Fix existing implementation gaps and ensure the homepage foundation is stable before feature work.

- [x] T010 [P] Fix duplicate or invalid exports in `src/components/ContactForm.tsx`.
- [x] T011 [P] Ensure `src/components/Header.tsx` anchors and mobile menu work correctly.
- [x] T012 [P] Confirm `src/components/Footer.tsx` contains valid navigation and social links.
- [x] T013 [P] Adjust global layout margins/padding in `src/app/layout.tsx` and `src/styles/globals.css`.
- [x] T014 Update `src/components/SEO.tsx` or `src/app/layout.tsx` to include all required SEO meta tags.

**Checkpoint**: The page structure and shared layout are correct and ready for content completion.

---

## Phase 3: User Story 1 - Discover ChefGenie App (Priority: P1)

**Goal**: Make the homepage clearly explain ChefGenie with a strong hero and features section.

**Independent Test**: The homepage shows the hero heading, CTA buttons, and feature cards.

- [x] T015 [P] [US1] Improve hero section copy and CTA button accessibility in `src/components/Hero.tsx`.
- [x] T016 [P] [US1] Verify `Download Now` and `Learn More` buttons anchor to `#download` and `#features`.
- [x] T017 [P] [US1] Enhance the mockup graphic and decorative elements for responsive display in `src/components/Hero.tsx`.
- [x] T018 [P] [US1] Review feature cards in `src/components/Features.tsx` and update descriptions to match the spec.
- [x] T019 [US1] Ensure the homepage composition in `src/app/page.tsx` includes `Hero`, `Features`, and subsequent sections in a logical order.
- [x] T020 [US1] Confirm that the hero and features sections render correctly on mobile, tablet, and desktop.

**Checkpoint**: User Story 1 should be visually complete and functionally navigable.

---

## Phase 4: User Story 4 - Interactive Experience (Priority: P1)

**Goal**: Add engaging micro-interactions and animations throughout the page to demonstrate ChefGenie's responsive nature.

**Independent Test**: Page elements respond with smooth animations, hover effects, and visual feedback.

- [x] T021 [P] [US4] Add hover effects and transitions to feature cards in `src/components/Features.tsx` using Framer Motion.
- [x] T022 [P] [US4] Implement scroll-triggered animations for section reveals in all components using intersection observer.
- [x] T023 [P] [US4] Add micro-interactions to buttons, links, and form fields across all components (ripples, color changes, focus states).
- [x] T024 [P] [US4] Create loading states and success animations for form submissions in `src/components/ContactForm.tsx` and `src/components/Newsletter.tsx`.
- [x] T025 [P] [US4] Add subtle background animations and decorative elements that respond to user interaction in `src/components/Hero.tsx`.
- [x] T026 [P] [US4] Optimize all micro-interactions for touch devices with appropriate tap targets and gesture feedback.
- [x] T027 [US4] Implement reduced motion preferences for accessibility across all animated components.

**Checkpoint**: The page should feel dynamic and responsive with smooth animations throughout.

---

## Phase 5: User Story 2 - Download the App (Priority: P2)

**Goal**: Provide clear app store download options with proper badges and device-aware guidance.

**Independent Test**: The download section displays both store links and a QR area.

- [x] T028 [P] [US2] Replace placeholder app badges with final App Store and Google Play badge assets or a design-complete button style in `src/components/Downloads.tsx`.
- [x] T029 [P] [US2] Verify the Apple App Store link in `src/components/Downloads.tsx` points to the correct `apps.apple.com` URL.
- [x] T030 [P] [US2] Verify the Google Play Store link in `src/components/Downloads.tsx` points to the correct `play.google.com` URL.
- [x] T031 [P] [US2] Improve the QR code placeholder in `src/components/Downloads.tsx` with a real QR asset or styled instructional card.
- [x] T032 [US2] Validate or refine device detection logic in `src/components/Downloads.tsx` so iOS and Android users see the appropriate highlight.
- [x] T033 [US2] Add interactive feedback to download buttons (hover states, click animations) using animation hooks.

**Checkpoint**: User Story 2 should have a polished and correct download section with engaging interactions.

---

## Phase 6: User Story 3 - Learn More and Engage (Priority: P3)

**Goal**: Enable visitors to learn about the team, see social proof, sign up, and submit feedback.

**Independent Test**: About, testimonials, newsletter, and contact form are present and functional.

- [ ] T034 [P] [US3] Confirm `src/components/About.tsx` covers mission, team story, and supporting stats.
- [ ] T035 [P] [US3] Review testimonials in `src/components/Testimonials.tsx` and ensure they support the core value proposition.
- [x] T036 [P] [US3] Improve newsletter form behavior in `src/components/Newsletter.tsx`, including visible success feedback and animations.
- [ ] T037 [P] [US3] Fix the contact form submission UX in `src/components/ContactForm.tsx` and keep accessible labels, validation, and state handling with smooth transitions.
- [ ] T038 [P] [US3] Add or verify links for privacy policy and terms in `src/components/Footer.tsx`; create placeholder pages if they do not exist.
- [ ] T039 [US3] Ensure all section IDs (`#about`, `#contact`, `#download`, `#features`) are correct and anchor navigation works.
- [ ] T040 [US3] Add hover effects and transitions to testimonials and navigation elements using animation hooks.

**Checkpoint**: User Story 3 should provide a full engagement journey with interactive feedback.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, accessibility, performance, and release preparation.

- [ ] T041 [P] Run Cypress tests and update coverage for homepage navigation, downloads, and contact submission.
- [ ] T042 [P] Add a `cypress` script to `package.json` if missing, such as `cypress:run` or `cypress:open`.
- [ ] T043 [P] Audit keyboard navigation and focus states across the homepage.
- [ ] T044 [P] Confirm page metadata and social preview tags via `src/components/SEO.tsx` or `src/app/layout.tsx`.
- [ ] T045 [P] Optimize images and decorative assets to keep load times under 3 seconds.
- [ ] T046 [P] Update any placeholder UI assets or copy that remain in the page.
- [ ] T047 [P] Verify that the homepage is responsive at small, medium, and large breakpoints.
- [ ] T048 [P] Test animation performance and ensure 60fps on target devices.
- [ ] T049 [P] Implement graceful degradation for older browsers and reduced motion preferences.
- [ ] T050 [P] Update `specs/001-chefgenie-landing-page/spec.md` and `plan.md` with final implementation status.

---

## Dependencies & Execution Order

- Phase 0 is animation setup and can be completed before other phases.
- Phase 1 is review/prep and can be completed immediately.
- Phase 2 must be completed before the feature sections are finalized.
- User Story phases (3–6) can run in parallel after Phase 2 if team capacity allows.
- Phase 7 is the final polish pass and should run after the main sections are complete.

## Notes

- Keep tasks specific to existing files in `src/components/`, `src/hooks/`, and `src/app/`.
- Use the current Cypress tests as the primary verification path for the landing page.
- Prefer small, reviewable changes rather than broad refactors in this migration.
- Animation tasks should leverage the custom hooks created in Phase 0 for consistency.
- Test interactive features on both desktop (hover) and mobile (touch) devices.
