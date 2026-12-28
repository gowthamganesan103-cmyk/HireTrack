# HireTrack

HireTrack is a frontend-only recruitment management platform for administrators, recruiters, and candidates. The current foundation includes a public marketing landing page, simulated login and registration screens, a routed responsive recruiter dashboard, and a reusable Tailwind design system; feature modules are intentionally staged for follow-up work.

## Current foundation

- Responsive workspace navigation and top bar
- Responsive public landing page with platform overview and demo-marked sample content
- Features, About, and Contact pages with a client-side-only contact form and sample contact details
- Clearly labeled mock login and registration routes (no credentials or account data are stored)
- Inline authentication validation, accessible password visibility controls, and registration password confirmation
- Searchable, status-filtered sample job listings shared with the dashboard preview
- Session-only job creation, editing, closing, and reopening with application records preserved
- Searchable candidate applications with stage filters and local-only pipeline updates
- Candidate-specific application history for stage changes and scheduled interviews
- Interview scheduling from eligible applications, with session-only completion outcomes, notes, cancellations, and a calendar
- Interview outcomes advance, continue, or reject the associated application; only scheduled interviews appear as upcoming
- Dashboard metrics, pipeline, upcoming interviews, recent activity, and role applicant counts derived from shared recruiter workspace data
- React Router routes for overview, jobs, candidates, reports, interviews, and not-found
- Tailwind CSS v4 theme tokens and reusable accessible UI components
- Vitest and React Testing Library smoke tests

## Technology

- React and Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios (reserved for future API integration; no API is called)
- Lucide React
- Vitest, jsdom, and React Testing Library

## Getting started

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

## Commands

```sh
npm test          # Run the test suite once
npm run test:watch
npm run build     # Create a production build
npm run lint
```

## Design system

Tailwind CSS v4 theme tokens are defined in `src/styles/tokens.css`, semantic typography utilities are in `src/styles/typography.css`, and global font, page, link, and focus defaults are in `src/index.css`. The palette, typography, spacing, radii, shadows, and responsive breakpoints are available as Tailwind utilities (for example `bg-primary-600`, `text-muted`, `rounded-card`, and `p-card`). Reusable `PageHeading`, `SectionHeading`, `Subheading`, `BodyText`, `Caption`, and `Overline` components keep page copy consistent and adapt page headings for smaller screens.

Reusable controls and layout primitives are exported from `src/components/ui/index.js`: `Button`, `TextInput`, `SearchInput`, `SelectInput`, `Textarea`, `Card`, `Badge`, `Avatar`, `Spinner`, and `EmptyState`. Buttons support primary, secondary, outline, and danger variants. Form controls connect labels, helper text, and validation errors for assistive technology; `TextInput` supports an accessible `showPasswordToggle` control for password fields. Interactive components include visible keyboard focus and disabled states.

## Demo data and authentication

The dashboard and job listings use sample workspace data; newly created jobs, candidate stage updates, scheduled interviews, interview outcomes, cancellations, application history, and recent activity are derived from the current session and remain in memory. Candidate profiles and server integration are not implemented yet; no demo credentials are available in this foundation increment.

## Planned architecture

```text
src/
  components/layout/  Shared application shell
  components/ui/      Reusable design-system components
  context/            Session-only job, application, and interview state
  data/               Frontend-only sample data
  hooks/              Shared application state hooks
  pages/              Route-level screens
  routes/             Route configuration
  styles/             Tailwind v4 design tokens
  test/               Vitest setup and tests
  utils/              Shared UI helpers
```

Upcoming independent increments will add role-specific experiences and localStorage-backed mock services before any optional backend integration.

## Screenshots

Screenshots will be added after the initial dashboard is captured in a running browser.
