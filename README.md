# Library App - Learning Journey

## Project Setup

- Created with `npx create-next-app@latest` with defaults (TypeScript, Tailwind, App Router)
- Running with `npm run dev` at http://localhost:3000

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Files

**Root-level config files**

| File                      | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `next.config.ts`          | Next.js coniguration                                   |
| `tscondig.json`           | TypeScript compiler settings                           |
| `packages.json`           | Dependencies and script (`npm run dev`, `build`, etc.) |
| `postcss.config.mjs`      | Code linting rules                                     |
| `AGENTS.md` / `CLAUDE.md` | AI assistant instructions                              |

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
```

Right now, the "API" is implicit, as Server Actions and Server Components directly query Firestore. There is no separate API layer, the backend logic is embedded in Next.js.

In the future, I'll switch to something like this:

```
Browser → Next.js Server → .NET API → Firestore
                              ↑
                         "Proper API"
```

The .NET API is a dedicated backend service with its own endpoints: `GET /books`, `POST /books` etc. Next.js will become a frontend server that calls this API (effectively decoupling the API)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
