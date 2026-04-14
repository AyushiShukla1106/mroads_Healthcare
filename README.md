# CareVoice — Healthcare Grievance & Incident Workflow

CareVoice is a multi-step grievance and incident submission system built for healthcare environments. It lets patients, family members, and caregivers file structured reports — grievances, incidents, complaints, or feedback — and gives administrators a dashboard to track and manage every submission.

The project is built with Next.js 15 App Router, TypeScript, Material UI, and Tailwind CSS. It runs with a single `npm install && npm run dev` and has five seed submissions pre-loaded so you can explore every part of the UI immediately.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Design Decisions](#design-decisions)
- [Form Validation Strategy](#form-validation-strategy)
- [Server Actions](#server-actions)
- [Authentication](#authentication)
- [Component Reusability](#component-reusability)

---

## Features

- Static login page with cookie-based session and demo credential auto-fill
- Five-step guided form with per-step Zod validation and React Hook Form
- Save draft at any point during form filling — progress is preserved
- Review page before final submission with section-level edit navigation
- Dashboard with full-text search, multi-filter (status, type, severity, department, date range), and pagination
- Submission detail page with live status update dropdown
- All data mutations go through Server Actions — no REST routes anywhere
- Skeleton loading states and an error boundary on every major section
- Responsive layout from mobile through widescreen

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15.1 | App Router, Server Actions, server components |
| TypeScript | 5.x | End-to-end type safety |
| Material UI | 6.x | Component library and design system |
| Tailwind CSS | 3.x | Layout utilities |
| React Hook Form | 7.x | Per-step form state management |
| Zod | 3.x | Schema validation on client and server |
| uuid | 11.x | Submission ID generation |

---

## Getting Started

You need Node.js 18.17 or later.

```bash
git clone https://github.com/your-org/healthcare-grievance.git
cd healthcare-grievance
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will land on the login page. Use the demo credential card to auto-fill and sign in, or type them manually:

```
Email:    mroads@gmail.com
Password: mroadsayushi
```

After login you are redirected to the dashboard, which already has five realistic submissions loaded across all statuses, types, and severities.

```bash
npm run build
npm start
```

```bash
npm run lint
```

---

## Project Structure

```
src/
├── app/
│   ├── login/
│   │   └── page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── DashboardClient.tsx
│   │   └── DashboardStats.tsx
│   ├── submit/
│   │   ├── page.tsx
│   │   └── SubmitFormClient.tsx
│   ├── submissions/
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── SubmissionDetailClient.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
│
├── components/
│   ├── dashboard/
│   │   ├── DashboardFilters.tsx
│   │   └── SubmissionsTable.tsx
│   ├── form/
│   │   ├── FormStepIndicator.tsx
│   │   ├── PatientInfoStep.tsx
│   │   ├── IncidentDetailsStep.tsx
│   │   ├── NarrativeInfoStep.tsx
│   │   ├── ContactPreferencesStep.tsx
│   │   └── ReviewStep.tsx
│   ├── layout/
│   │   ├── MuiProvider.tsx
│   │   └── Navbar.tsx
│   └── ui/
│       ├── EmptyState.tsx
│       ├── ErrorBoundary.tsx
│       ├── InfoCard.tsx
│       ├── LoadingStates.tsx
│       ├── PageHeader.tsx
│       └── StatusBadge.tsx
│
├── hooks/
│   └── useFormState.ts
│
├── lib/
│   ├── actions/
│   │   └── grievance.actions.ts
│   ├── auth/
│   │   └── index.ts
│   ├── utils/
│   │   └── index.ts
│   └── validations/
│       └── grievance.schema.ts
│
├── store/
│   └── submissions.store.ts
│
└── types/
    └── index.ts
```

---

## Design Decisions

**In-memory store instead of a database**

The store lives in `submissions.store.ts` as a plain JavaScript Map. It ships with five realistic seed records so the dashboard is populated on first run. Swapping it for Prisma or Drizzle is straightforward — the Server Actions are the only layer that touches the store, so you replace the Map operations in one file and nothing else changes.

**Server Actions as the only data layer**

There are no API routes in this project. Every mutation — create draft, submit, fetch submissions, update status — goes through a Server Action in `lib/actions/grievance.actions.ts`. This keeps the data layer co-located with the framework, removes boilerplate, and gives you full TypeScript safety from the action signature through to the calling component without writing fetch wrappers.

Every action returns a typed `ActionResult<T>` shape — either `{ success: true, data: T }` or `{ success: false, error: string }`. Calling code checks the flag instead of wrapping things in try/catch.

**Per-step validation**

Each form step has its own Zod schema and its own `useForm` instance. Validation only fires for the fields visible on the current step. Errors are scoped and can never bleed into a step the user has not visited yet. When the user hits Submit on the review page, the full composed schema runs again server-side as a second validation gate that cannot be bypassed by a client with JavaScript disabled or modified.

**`useFormState` custom hook**

All multi-step form state — current step, accumulated data across steps, draft ID, save-draft logic, last saved timestamp — lives in a single hook at `hooks/useFormState.ts`. The form orchestrator component `SubmitFormClient.tsx` just wires up handlers and renders the current step. It holds no state of its own.

**MUI and Tailwind together**

Tailwind's `preflight` is disabled in `tailwind.config.ts` so it does not conflict with MUI's CSS baseline reset. MUI handles every component's appearance through the custom theme in `MuiProvider.tsx`. Tailwind handles layout and spacing utilities only. The theme defines typography, colour tokens, shadow scale, border radii, and per-component style overrides in one place.

**Typography**

The project uses Sora throughout — a geometric sans-serif that reads as modern and precise without feeling cold. It works well at both display sizes for headings and small sizes for table cells and labels. Weights 400, 600, 700, and 800 are loaded from Google Fonts.

**Colour palette**

Navy `#1a3a6b` is the primary colour — it reads as institutional and trustworthy, which fits a healthcare compliance tool. Semantic colours follow a traffic-light pattern: green for resolved, amber for under review, red for critical and error states. Every status, severity, and type badge has its own background, border, and text colour defined as a config object in `StatusBadge.tsx`, so adding a new status means adding one object.

**Dashboard server/client split**

`dashboard/page.tsx` is a Server Component that fetches the summary stats before the page renders. `DashboardClient.tsx` is a Client Component that owns filter and pagination state. The stats row appears immediately on load without a client-side waterfall, and filter changes are handled in the client without triggering a full server round-trip.

---

## Form Validation Strategy

```
User fills step N
    ↓
React Hook Form validates against per-step Zod schema on submit
    ↓
Data merged into formData via useFormState hook
    ↓
User completes step 4 and lands on the review page
    ↓
User clicks Submit
    ↓
submitGrievanceAction runs fullGrievanceSchema.safeParse server-side
    ↓
Pass  → status set to submitted, redirect to /submissions/[id]?submitted=true
Fail  → fieldErrors returned and displayed on the review page
```

---

## Server Actions

All actions live in `src/lib/actions/grievance.actions.ts`.

| Action | What it does |
|---|---|
| `createDraftAction` | Creates or updates a draft. Called by Save Draft. |
| `submitGrievanceAction` | Runs full server-side validation, sets status to submitted. |
| `getSubmissionAction` | Fetches one submission by ID. |
| `getSubmissionsAction` | Returns a filtered and paginated submission list. |
| `updateSubmissionStatusAction` | Updates status from the detail page dropdown. |
| `getDashboardStatsAction` | Returns counts grouped by status, severity, and type. |

---

## Authentication

Login is static. Credentials are validated in `lib/auth/index.ts` against hardcoded values. On success, an `auth_token` cookie is set with an 8-hour expiry. The root page checks this cookie and redirects to `/dashboard` if present, or `/login` if not. The Navbar shows a user menu with a Sign Out option that clears the cookie and returns to the login page.

The login page includes a demo credential card that auto-fills both fields on click so reviewers can sign in without typing.

---

## Component Reusability

| Component | Used in |
|---|---|
| `StatusBadge` | Dashboard table, submission detail sidebar |
| `SeverityBadge` | Dashboard table, submission detail sidebar, review step |
| `TypeBadge` | Dashboard table, submission detail sidebar, review step |
| `PageHeader` | Dashboard, submit form, submission detail |
| `InfoCard` | Dashboard summary stats |
| `EmptyState` | Submissions table when no records match the current filter |
| `FormStepIndicator` | Submit form — desktop stepper and mobile progress bar |
| `ErrorBoundary` | Root layout, dashboard, submit form step wrapper |
| `LoadingStates` | Dashboard skeleton, form skeleton, table row skeletons |

All components in `src/components/ui/` are stateless. They accept typed props and render. None of them fetch data or hold internal state.