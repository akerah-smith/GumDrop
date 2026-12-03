# GumDrop

GumDrop is an interactive demo that runs on a monitor at our booth. Visitors answer a
few questions, Claude (through AWS Bedrock) builds them a small project, and GumDrop
writes a link to that project onto an NFC tag they can take with them.

The repo has two halves:

| Folder      | What it is                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `frontend/` | What visitors see and tap: Vite + React + TypeScript                       |
| `backend/`  | Server code: talks to Claude via Bedrock, publishes projects, runs the NFC device. Node.js + Express + TypeScript |
| `docs/`     | Architecture notes and decisions ([docs/architecture.md](docs/architecture.md)) |

## Prerequisites

1. **Node.js 22 or newer.** Check with `node -v`.
   If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm use` in the repo root (it reads `.nvmrc`).
2. **AWS CLI v2.** Check with `aws --version`.
   Install: <https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html>
3. **AWS access to Bedrock.** Ask the team lead for access to our AWS account, then sign in:

   ```sh
   aws login
   ```

   This stores a temporary session on your machine. The backend picks it up automatically.
   **Never put AWS keys in `.env` or in code.**

## Install and run

```sh
# 1. Get the code
git clone https://github.com/akerah-smith/NFC-Tag-Dispenser-Demo.git
cd NFC-Tag-Dispenser-Demo

# 2. Backend (terminal 1)
cd backend
npm install
cp .env.example .env
npm run dev
# → GumDrop backend listening on http://localhost:3001

# 3. Frontend (terminal 2, from the repo root)
cd frontend
npm install
cp .env.example .env
npm run dev
# → Local: http://localhost:5173/
```

### Check that it works

- Open <http://localhost:5173>. You should see **"Connected to backend"** in green.
- Open <http://localhost:3001/api/health>. You should see `{"ok":true}`.

## Environment settings

Each half has a `.env.example` (committed, placeholders only). Copy it to `.env`
(ignored by git) and change values there.

### `backend/.env`

| Setting        | Default                      | What it does                                                  |
| -------------- | ---------------------------- | ------------------------------------------------------------- |
| `PORT`         | `3001`                       | Port the backend listens on. Must match `BACKEND_URL` below.  |
| `AWS_REGION`   | `us-east-1`                  | AWS region where Bedrock is enabled for our account.          |
| `CLAUDE_MODEL` | `anthropic.claude-opus-5-5`  | Which Claude model to call on Bedrock.                         |

### `frontend/.env`

These are read by the Vite dev server only. They're never sent to the browser.

| Setting         | Default                 | What it does                                          |
| --------------- | ----------------------- | ----------------------------------------------------- |
| `BACKEND_URL`   | `http://localhost:3001` | Where Vite forwards `/api/*` requests during development. |
| `FRONTEND_PORT` | `5173`                  | Port the frontend dev server listens on.              |

## Useful commands

| Where       | Command             | What it does                              |
| ----------- | ------------------- | ----------------------------------------- |
| `backend/`  | `npm run dev`       | Start the server; restarts when you save. |
| `backend/`  | `npm run typecheck` | Check types without running.              |
| `backend/`  | `npm run build`     | Compile to `dist/`.                       |
| `backend/`  | `npm start`         | Run the compiled build.                   |
| `frontend/` | `npm run dev`       | Start the dev server with hot reload.     |
| `frontend/` | `npm run build`     | Type-check and build to `dist/`.          |
| `frontend/` | `npm run lint`      | Lint with oxlint.                         |

## Common setup problems

**The frontend says "Cannot reach backend."**
The backend isn't running, or it's on a different port. Start it with `cd backend && npm run dev`,
and make sure `PORT` in `backend/.env` matches `BACKEND_URL` in `frontend/.env`.
Restart the frontend after you change its `.env`.

**`Error: listen EADDRINUSE: address already in use :::3001` (or `:5173`)**
Something else is using that port. Find it with `lsof -i :3001` and stop it,
or change the port in `.env` (update both files if it's the backend port).

**`npm install` fails, or you see syntax errors when starting**
Your Node.js is probably too old. Run `node -v`; it needs to be 22 or newer.

**`npm warn install-scripts ... esbuild`**
Safe to ignore. Everything works without that script.

**AWS errors such as `Could not load credentials` or `ExpiredToken`**
Your AWS session is missing or expired. Run `aws login` again.
(Nothing calls Bedrock yet, so you'll only see this once Claude features land.)

**AWS `AccessDeniedException` mentioning a model**
Your AWS user doesn't have access to that model in `AWS_REGION`. Check the region, or ask the team lead.

**`git status` shows a `.env` file**
It shouldn't. `.env` files are listed in `.gitignore`. If one shows up, don't commit it;
tell the team so we can fix `.gitignore`.

---

*Confidential — Internal Use Only — Accenture Maker's Lab, 1MW*