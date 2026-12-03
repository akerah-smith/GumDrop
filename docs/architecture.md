# Architecture

## Overview

```
┌─────────────────────────┐
│ FRONTEND                │   What visitors see on the demo monitor.
│ frontend/               │   Welcome screen, questions, timer, project preview.
└────────────┬────────────┘
             │
             │  asks the backend for things
             │  (requests to /api/...)
             ▼
┌─────────────────────────┐
│ BACKEND                 │   Server code running behind the scenes.
│ backend/                │   The frontend never talks to Claude or the
└──────┬───────────┬──────┘   NFC device directly; it always goes through here.
       │           │
       │           │
       ▼           ▼
┌────────────┐ ┌──────────────┐
│ CLAUDE     │ │ NFC DEVICE   │
│ via AWS    │ │ writes the   │
│ Bedrock    │ │ project link │
│            │ │ onto a tag   │
└────────────┘ └──────────────┘
```

**A visitor's trip through the system:**

1. The visitor answers questions on the **frontend**.
2. The frontend sends the answers to the **backend**.
3. The backend asks **Claude** (through AWS Bedrock) to build a project, then publishes it.
4. The backend tells the **NFC device** to write the project's link onto a tag.
5. The frontend shows the project preview, and the visitor takes the tag.

## Decisions

### Vite dev proxy instead of CORS
In development, the frontend calls relative URLs like `/api/health`. Vite forwards
`/api/*` to the backend (`frontend/vite.config.ts`). The browser only ever talks to
one origin, so the backend doesn't need CORS middleware.

### No AWS keys in config
The backend creates its Bedrock client with only a region (`backend/src/claude.ts`).
The AWS SDK finds credentials on its own: from `aws login` locally, from the
hosting platform's role in production. Keys never live in `.env` or code.

### Built-in `.env` loading
The backend uses Node's built-in `process.loadEnvFile()` rather than the `dotenv`
package. That's one less dependency.

### `tsx` for development
`npm run dev` in the backend uses `tsx watch`, which runs TypeScript directly and
restarts on file changes. `npm run build` compiles to `dist/` with `tsc` for production.
