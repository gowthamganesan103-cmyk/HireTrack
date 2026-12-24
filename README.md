# HireTrack

HireTrack is a frontend-only recruitment management platform for administrators, recruiters, and candidates. This first increment establishes the routed application shell and a responsive recruiter dashboard preview; feature modules are intentionally staged for follow-up work.

## Current foundation

- Responsive workspace navigation and top bar
- Dashboard preview with hiring metrics, pipeline, interviews, and open roles
- React Router routes for overview, jobs, candidates, reports, interviews, and not-found
- Tailwind CSS v4 integration for upcoming feature development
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

## Demo data and authentication

The current dashboard uses static sample content for visual preview only. Authentication, persistence, and server integration are not implemented yet; no demo credentials are available in this foundation increment.

## Planned architecture

```text
src/
  components/layout/  Shared application shell
  pages/              Route-level screens
  routes/             Route configuration
  test/               Vitest setup and tests
```

Upcoming independent increments will add public pages, mock authentication, role-specific experiences, and localStorage-backed mock services before any optional backend integration.

## Screenshots

Screenshots will be added after the initial dashboard is captured in a running browser.
