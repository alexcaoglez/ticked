# Ticked

A personal task manager built as the final project for the Ironhack Web Development Bootcamp.

**Live demo → https://alexcaoglez.github.io/ticked/**

Users sign up, confirm their email, sign in, and manage a private list of tasks — create, edit, complete, and delete — backed by Supabase for auth and database.

## Stack

- **Vue 3** (Composition API, `<script setup>`)
- **Vue Router 4** — two routes: `/auth` and `/`
- **Pinia** — user store and task store
- **Supabase** (`@supabase/supabase-js` v2) — authentication + PostgreSQL database with RLS

## Setup

### 1. Environment variables

Copy `.env.example` to `.env` and fill in your Supabase project credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> `.env` is in `.gitignore` and will not be committed. The deployed build reads these from GitHub Actions secrets.

### 2. Create the database table

In your Supabase project dashboard:

1. Go to **SQL Editor** → **New query**
2. Paste the contents of `supabase/schema.sql`
3. Click **Run**

This creates the `tasks` table with Row Level Security enabled. Each user can only read and write their own tasks.

### 3. Supabase Auth — URL configuration

In your Supabase dashboard go to **Authentication → URL Configuration** and set:

- **Site URL**: `https://alexcaoglez.github.io/ticked/`
- **Redirect URLs**: add `https://alexcaoglez.github.io/ticked/**`

This ensures the email confirmation link redirects back to the deployed app.

### 4. Install and run locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

```bash
npm run build   # production build
npm run preview # preview the production build locally
```

## Deployment

The app is deployed to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). Every push to `main` triggers a build and deploy. The Supabase credentials are stored as repository secrets (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`).

## Project structure

```
src/
├── App.vue              # Mounts app, checks session, redirects
├── assets/main.css      # All styles — no UI framework
├── components/
│   ├── AppHeader.vue    # Header with brand and nav
│   ├── Nav.vue          # Email display + sign-out button
│   ├── NewTask.vue      # Input to add a task
│   ├── SignIn.vue       # Sign-in form
│   ├── SignUp.vue       # Sign-up form with confirmation
│   └── TaskItem.vue     # Single task row — checkbox, inline edit, delete
├── main.js
├── pages/
│   ├── Auth.vue         # Tabbed sign-in / sign-up page
│   └── Dashboard.vue    # Task list, split into pending and done
├── router/index.js      # Route guards check Supabase session
├── store/
│   ├── user.js          # Auth state and actions
│   └── task.js          # Task CRUD against Supabase
└── supabase.js          # Supabase client initialisation
supabase/
└── schema.sql           # Table + RLS policies — run once in Supabase
.github/
└── workflows/
    └── deploy.yml       # Build + deploy to GitHub Pages on push to main
```

## Notes

- Email confirmation is required by default in Supabase. After signing up, users must click the link in their inbox before they can sign in. The app surfaces this clearly.
- The router guard (`router/index.js`) checks the session on every navigation, so unauthenticated users can never reach the dashboard directly by URL.
- Task mutations always call `fetchTasks()` after completing to keep the local state in sync with the database.
- Hash-based routing (`createWebHashHistory`) is used so direct URL loads and refreshes work on GitHub Pages without a server rewrite rule.
