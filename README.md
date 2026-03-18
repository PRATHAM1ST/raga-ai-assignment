# RagaCare Hub - B2B Healthcare SaaS Frontend

Production-grade frontend built for an interview-level assignment using Next.js App Router, TypeScript strict mode, Firebase Authentication, Zustand, Recharts, and a custom reusable component system.

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript (strict)
- Tailwind CSS 4
- Zustand (global state)
- Firebase Authentication (Email/Password)
- React Hook Form + Zod (form validation)
- Recharts (analytics charts)
- Native Service Worker + Notification API

## Feature Overview

### Authentication Module

- Login page at `/login`
- Firebase email/password sign-in
- React Hook Form + Zod schema validation
- Friendly auth error mapping (`invalid credentials`, `provider disabled`, etc.)
- Session persistence through `onAuthStateChanged`
- Protected app area with layout-level auth guard and redirect to login

### Dashboard

- KPI summary cards
- Recent trend snapshot
- Quick navigation to patient module
- Notification trigger action (`Trigger Follow-up Notification`)
- Skeleton loading states

### Analytics

- Time range filtering (`7d`, `30d`, `90d`)
- Recharts visualizations:
	- Appointment trends (line chart)
	- Patient growth (area + bar chart)
	- Condition distribution (horizontal bar chart)
- Responsive chart containers
- Skeleton loading states

### Patient Module

- Patient list page at `/patients`
- Grid view and list view with global view toggle state
- Search by patient name, condition, or doctor
- Reusable patient components (`RiskBadge`, `PatientGridCard`, `PatientsListTable`)
- Dynamic detail page at `/patients/[id]`
- Detail summary cards + notification action (`Notify Care Team`)
- Empty states and skeleton loading states

### Notifications (Service Worker)

- Service worker registered at app bootstrap
- Local notification dispatch via message channel (`SHOW_LOCAL_NOTIFICATION`)
- Notification click deep-linking into the app
- Fallback to `new Notification(...)` when worker postMessage is unavailable

### State Management (Zustand)

Global store slices include:

- Auth state (`authReady`, `authUser`, `authError`)
- UI state (`patientViewMode`, `analyticsRange`)
- Notification permission state

### Performance and Scalability

- Route-level lazy loading via feature host registry (micro-frontend inspired)
- Memoized reusable patient list components
- Suspense-like progressive loading experience through dynamic loading fallbacks + skeleton UI
- Clear separation between features, hooks, services, and shared UI primitives

## Project Structure

```text
app/
	(auth)/
		login/
	(dashboard)/
		layout.tsx
		dashboard/
		analytics/
		patients/
			[id]/
	api/
		analytics/
		patients/
			[id]/
components/
	auth/
	layout/
	mfe/
	notifications/
	patients/
	shared/
	ui/
features/
	analytics/
	dashboard/
	patients/
hooks/
lib/
services/
store/
types/
utils/
public/
	health-sw.js
```

## Environment Variables

Copy `.env.example` to `.env.local` and provide Firebase values:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
```

## Firebase Console Setup

1. Open Firebase Console and select your project.
2. Go to `Authentication > Sign-in method`.
3. Enable `Email/Password`.
4. Ensure `localhost` is listed in authorized domains.

If this is not configured, login can fail with errors like `auth/configuration-not-found` or `auth/operation-not-allowed`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Add all `NEXT_PUBLIC_FIREBASE_*` environment variables in Vercel project settings.
4. Deploy.

## Notes

- Backend is intentionally mocked through App Router API routes for frontend-focused implementation.
- Service worker notifications are local/browser notifications (no FCM server integration required for this assignment).
