# Implementation Plan: ChefGenie Landing Page

**Branch**: `001-chefgenie-landing-page` | **Date**: 2026-04-15 | **Spec**: `specs/001-chefgenie-landing-page/spec.md`
**Input**: Feature specification from `/specs/001-chefgenie-landing-page/spec.md`

## Summary

Build the ChefGenie landing page as a polished marketing experience for the AI kitchen companion app. The landing page must clearly communicate the product value, highlight core AI-driven cooking features, provide prominent app store download options for both Android and iOS, and offer engagement touchpoints through an about section, testimonials, newsletter signup, and contact form.

This implementation will use the existing Next.js app router with TypeScript and Tailwind-style utility classes to deliver a responsive, accessible, high-performance homepage. The page should be production-ready with SEO metadata, fast loading assets, and strong mobile UX.

## Technical Context

**Language/Version**: TypeScript with Next.js app router (existing project)
**Primary Dependencies**: Next.js, React, Tailwind-style CSS utilities, Cypress for end-to-end tests
**Storage**: N/A for landing page MVP (no persistent backend required)
**Testing**: Cypress E2E; component smoke tests can be added if needed
**Target Platform**: Web landing page (desktop, tablet, mobile browsers)
**Project Type**: Frontend web application
**Performance Goals**: Page load under 3 seconds on standard network, responsive across breakpoints, efficient asset usage
**Constraints**: Accessible WCAG 2.1 AA experience, SEO-friendly metadata, no backend integration required for MVP
**Scale/Scope**: Single-page marketing site for ChefGenie with core conversion and engagement flows

## Constitution Check

- User Experience First: Ensure the homepage is clear, scannable, and focused on value proposition
- Responsive Design: Mobile-first layout with adaptive hero, section stacking, and touch-friendly controls
- Performance Optimization: Optimize hero image, app badges, and any third-party assets so the page remains fast
- Accessibility Compliance: Use semantic markup, visible focus states, labels, and proper contrast ratios
- SEO and Marketing Focus: Provide page title, description, Open Graph metadata, and structured content for discovery
- Maintainable and Scalable Code: Keep components small, composable, and reusable across the landing page

## Project Structure

### Documentation (this feature)

```text
specs/001-chefgenie-landing-page/
├── plan.md
├── spec.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── ContactForm.tsx
│   ├── Downloads.tsx
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Newsletter.tsx
│   ├── SEO.tsx
│   └── Testimonials.tsx
└── styles/
    └── globals.css
public/
├── images/
└── favicon.ico
```

**Structure Decision**: Single frontend web application using the existing `src/app` + `src/components` layout. There is no separate backend or mobile app code in this repository.

## Implementation Phases

### Phase 0 — Validate and Align

- Confirm the landing page scope from `spec.md` and current app state
- Verify design and branding assets available in `public/images`
- Identify any missing real app store links or legal pages referenced by footer links
- Ensure current `src/app/page.tsx` composes the full homepage with all required sections

### Phase 1 — Core Page Composition

- Use `src/app/layout.tsx` for global metadata, fonts, and site layout
- Confirm `Header.tsx` is responsive with anchors for features, about, contact, and downloads
- Ensure `Footer.tsx` contains legal links, social links, and copyright information
- Integrate `SEO.tsx` if needed, or use `layout.tsx` metadata consistently

### Phase 2 — Landing Page Sections

- Hero: `src/components/Hero.tsx`
  - Clear tagline, value proposition, CTA buttons to downloads and features
  - Visual phone/mockup illustration and credibility statement
- Features: `src/components/Features.tsx`
  - Four core AI capabilities with icons and short descriptions
- Downloads: `src/components/Downloads.tsx`
  - App Store and Play Store buttons
  - Device-aware emphasis and optional QR code section
- About: `src/components/About.tsx`
  - Mission statement, team story, and high-level metrics
- Testimonials: `src/components/Testimonials.tsx`
  - Social proof with user quotes
- Newsletter: `src/components/Newsletter.tsx`
  - Subscriber capture with inline confirmation state
- Contact: `src/components/ContactForm.tsx`
  - Feedback form with success state and accessible labels

### Phase 3 — polish, QA, and validation

- Replace placeholder assets with finalized logos, badges, and imagery
- Fix any duplicate or invalid exports in components
- Add missing legal routes or update footer links to valid pages
- Verify responsive layout on mobile, tablet, and desktop
- Run Cypress tests and add coverage for newsletter flow and footer anchors
- Confirm accessibility with keyboard navigation and aria semantics
- Optimize any oversized assets or large bundle usage

### Phase 4 — Launch readiness

- Confirm the page title, meta description, and Open Graph tags
- Validate app store button URLs
- Ensure contact form and newsletter flows are labeled as mock/demo if not connected to a real backend
- Review final page load performance and accessibility score

## Risks and Unknowns

- App store URLs are currently placeholders and must be validated before launch
- Contact and newsletter forms are UI mockups unless backend/email service integration is added
- Legal page routes `/privacy` and `/terms` may be missing in the current repo and should be added or linked correctly

## Success Criteria

- Landing page fully renders in the existing Next.js app with all sections present
- Download buttons are visible and point to the correct store URLs
- Page is responsive across breakpoints and uses accessible markup
- Contact form and newsletter flows provide user feedback on submit
- SEO metadata is present and descriptive
- Cypress test coverage confirms hero navigation, downloads, and contact submission

## Notes

This plan is intentionally scoped for the landing page MVP. If a backend is later introduced for form submissions or newsletter capture, that work should be split into a follow-on feature iteration with separate tasks and API contracts.
