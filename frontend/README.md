# Rally Hub PRJ

Frontend application for the Rally Hub platform, built with production-ready React patterns and a feature-based architecture.

## Tech Stack

- React + TypeScript + Vite
- React Router
- TanStack Query
- Zustand
- React Hook Form + Zod
- Axios
- Tailwind CSS + shadcn/ui

## Key Features

- Auth flow with protected and guest routes
- User and admin role-based navigation
- Court search
- Profile and user management pages

## Prerequisites

- Node.js 20.19+
- npm 8+

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the BE (`badminton-booking-be`) on `http://localhost:5029`.

3. Run development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## API

The app calls `/api/v1` on its own origin. In development Vite proxies `/api` to `http://localhost:5029`. No env vars are needed.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm test
```

## Project Structure

```text
src/
  app/            # app wiring: router, providers
  features/       # business features
  shared/         # shared ui, layouts, hooks, constants
  lib/            # axios, api errors, query client
  styles/         # global styles
```

## Deployment Notes

- The host must proxy `/api` to the BE: auth cookies are `SameSite=Lax`.
- Use SPA rewrite rules for client-side routing.
- Add the frontend origin to the BE `Cors:AllowedOrigins`.
