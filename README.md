# Library App - Learning Journey

## Project Setup

- Created with `npx create-next-app@latest` with defaults (TypeScript, Tailwind, App Router)
- Running with `npm run dev` at http://localhost:3000

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Files

**Root-level config files**

| File                 | Description                                            |
| -------------------- | ------------------------------------------------------ |
| `next.config.ts`     | Next.js coniguration                                   |
| `tscondig.json`      | TypeScript compiler settings                           |
| `packages.json`      | Dependencies and script (`npm run dev`, `build`, etc.) |
| `postcss.config.mjs` | Code linting rules                                     |

**Core application**: all the pages go in the App Router root (`app/`)

| File          | Description                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| `layout.tsx`  | Root layout (wraps every page). Contins `<html>`, `<body>`, global providers |
| `page.tsx`    | Homepage (`/`). The default component rendered at root route                 |
| `globals.css` | Global styles with Tailwind directives                                       |
| `favicon.ico` | Browser tab icon                                                             |

**Supporting folders**

| Folder          | Description                                      |
| --------------- | ------------------------------------------------ |
| `public/`       | Static assets (images, fonts) served at root URL |
| `.next/`        | Build output (auto-generated)                    |
| `node_modules/` | Dependencies (auto-generated)                    |

## Architecture

```
Browser → Next.js Server → Firestore (via Admin SDK)
   ↑
  Firebase Auth (Client SDK for login)
```

- **Server Components:** Read books (filtered by userId)
- **Server Actions:** Add, update, delete (with userId set on write)
- **Client Components:** Login/Register UI, status buttons, rating, delete

Right now, the "API" is implicit, as Server Actions and Server Components directly query Firestore. There is no separate API layer, the backend logic is embedded in Next.js.

In the future, I'll switch to something like this:

```
Browser → Next.js Server → .NET API → Firestore
                              ↑
                         "Proper API"
```

The .NET API is a dedicated backend service with its own endpoints: `GET /books`, `POST /books` etc. Next.js will become a frontend server that calls this API (effectively decoupling the API)

## Security Model

**Admin SDK approach:** Firestore Security Rules are bypassed. Security is enforced in server code.

**Flow:**

1. User logs in via Client SDK (Firebase Auth)
2. Next.js server verifies user token via Admin SDK
3. All Firestore queries include `.where("userId", "==", verifiedUserId)`
4. Server never exposes other users' data

**Implications:**

- No need to write/maintain Firebase Security Rules
- Test mode rules remain in place (Admin SDK bypasses them)
- All data access goes through server (no client-to-Firestore direct access)
- Real-time listeners are not used

## Data Model

**Book document:**

- `id`: string (Firestore auto-generated)
- `title`: string
- `author`: string
- `status`: "WantToRead" | "Reading" | "Finished"
- `rating`: number | null (1-5)
- `dateAdded`: string (ISO timestamp)
- `userId`: string (Firebase Auth UID) ← **Added for user isolation**

## Build & Deployment

**Build command:** `npm run build`

**Build output:**

- `/` – Dynamic (server-rendered on each request) – requires authentication
- `/login` – Static (pre-built HTML)
- `/register` – Static (pre-built HTML)
- `/api/*` – Dynamic (serverless functions)

**Why `/` is dynamic:**

- Uses `cookies()` to read session cookie
- Requires an active request to authenticate the user
- Next.js cannot prerender it at build time

**Environment variables required in production:**

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
