# Ticked ✓

[![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-green?logo=supabase&logoColor=white)](https://supabase.com/)
[![Deploy](https://img.shields.io/badge/Live_demo-GitHub_Pages-blue?logo=github)](https://alexcaoglez.github.io/ticked/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> Final project for the Ironhack Web Development Bootcamp.

**Live demo → https://alexcaoglez.github.io/ticked/**

---

<!-- Add a screenshot here once the app is live:
![Ticked screenshot](./docs/screenshot.png)
-->

## What it does

Ticked is a personal task manager where each user has a private list. You sign up with email and password, confirm your inbox, and then you can:

- Add tasks
- Edit them inline
- Check them off (they move to a "Done" section)
- Uncheck them to bring them back
- Delete them
- Set a display name shown in the header

Everything is stored in Supabase — Postgres with Row Level Security, so no one can touch anyone else's data.

## Stack

| Layer | Tech |
|---|---|
| Frontend | Vue 3, Composition API, `<script setup>` |
| Routing | Vue Router 4 |
| State | Pinia |
| Backend / DB | Supabase (PostgreSQL + RLS) |
| Auth | Supabase Auth (email + password) |
| Build | Vite 5 |
| Deploy | GitHub Actions → GitHub Pages |
| Lint | ESLint + eslint-plugin-vue |

## Features

- Full CRUD on tasks — create, read, update, delete
- Two-table schema: `tasks` and `profiles` (username editable inline)
- RLS policies: users only see and modify their own rows
- DB trigger auto-creates a profile row on signup
- Password match validation and clear error messages (including the "email not confirmed" Supabase error)
- Pending and completed tasks shown in separate sections
- Responsive layout — works on mobile, tablet, and desktop
- Hash-based routing for GitHub Pages compatibility

## Getting started

### 1. Clone

```bash
git clone https://github.com/alexcaoglez/ticked.git
cd ticked
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Fill in your Supabase project credentials (find them in Supabase → Project Settings → API):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

`.env` is git-ignored. The deployed build reads these from GitHub Actions secrets.

### 3. Database setup

In your Supabase project: **SQL Editor → New query**, paste the contents of [`supabase/schema.sql`](./supabase/schema.sql), and click **Run**.

This creates:
- `profiles` table with RLS + a trigger that inserts a row on every new signup
- `tasks` table with RLS (4 policies: select / insert / update / delete, all filtered by `auth.uid()`)

> If you already ran a previous version of the schema (tasks-only), see the migration comments at the bottom of `schema.sql`.

### 4. Supabase Auth — URL configuration

In Supabase: **Authentication → URL Configuration**:

- **Site URL**: `https://alexcaoglez.github.io/ticked/`
- **Redirect URLs**: add `https://alexcaoglez.github.io/ticked/**`

This is what makes the email confirmation link land back on the app after clicking.

### 5. Run locally

```bash
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the dist/ build locally
npm run lint     # ESLint check
```

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which:
1. Installs deps and runs `npm run build` with the Supabase secrets injected
2. Uploads `dist/` as a Pages artifact
3. Deploys via `actions/deploy-pages`

The two secrets (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) are stored encrypted in the repo's Actions secrets.

## Project structure

```
src/
├── App.vue                   # Session check on mount, redirects
├── assets/main.css           # Design system — no UI framework
├── components/
│   ├── AppHeader.vue         # Sticky header
│   ├── Nav.vue               # Greeting + username edit + sign-out
│   ├── NewTask.vue           # Add task form
│   ├── SignIn.vue            # Sign-in form
│   ├── SignUp.vue            # Sign-up form (email/password/confirm)
│   ├── TaskItem.vue          # Task row — emits toggle/edit/delete
│   └── UsernameEditor.vue    # Inline name editor (props down / emit up)
├── main.js
├── pages/
│   ├── Auth.vue              # Tabbed auth page
│   └── Dashboard.vue        # Task list, listens to TaskItem emits
├── router/index.js           # Hash history, route guards
├── store/
│   ├── user.js               # Auth: fetchUser, signUp, signIn, signOut
│   ├── profile.js            # Profile: fetchProfile, updateUsername
│   └── task.js               # Tasks: full CRUD, fetchTasks after each mutation
├── supabase.js               # Supabase client
└── utils/
    └── validation.js         # Shared EMAIL_RE regex
supabase/
└── schema.sql                # Full schema + RLS + trigger + migration notes
.github/
└── workflows/deploy.yml      # CI/CD to GitHub Pages
```

## What's left for you to do

1. **Run `supabase/schema.sql`** in Supabase SQL Editor (if you haven't already, or re-run if you had an older version — the `create or replace` statements are idempotent).
2. **Set the Site URL** in Supabase Auth → URL Configuration (see step 4 above).
3. **Test with Postman/Insomnia** — Ironhack's rubric asks for evidence of API calls:
   - `POST /auth/v1/signup` with `{"email":"...","password":"..."}`
   - `POST /auth/v1/token?grant_type=password` for sign-in
   - `GET /rest/v1/tasks?select=*` with the JWT in `Authorization: Bearer <token>`
   - `POST /rest/v1/tasks`, `PATCH /rest/v1/tasks?id=eq.<id>`, `DELETE /rest/v1/tasks?id=eq.<id>`
   - `GET /rest/v1/profiles?select=*` and `PATCH /rest/v1/profiles?id=eq.<user_id>`

## Credits / resources

- [Supabase docs](https://supabase.com/docs) — especially the RLS and Auth sections
- [Vue 3 docs](https://vuejs.org/guide/)
- [Pinia docs](https://pinia.vuejs.org/)
- [Vue Router 4 docs](https://router.vuejs.org/)

## License

[MIT](./LICENSE) © 2026 Alejandro Cao
