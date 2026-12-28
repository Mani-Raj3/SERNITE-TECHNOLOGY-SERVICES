---
name: sernite-project
description: Project-specific workflow and guardrails for the SERNITE MERN technology services website. Use for any task in this repository to inspect the existing implementation first, follow the 9-phase plan, preserve working code, and report accurate progress.
---

# SERNITE Project Skill

## Purpose
Use this skill for any development, debugging, review, or planning task in the `SERNITE – Technology Services Website` repository. It ensures work is grounded in the actual codebase state, follows the project's phase plan, and avoids breaking existing functionality.

## Project Snapshot (as of inspection)
- **Project name:** SERNITE – Technology Services Website
- **Type:** Professional client website (MERN)
- **Stack:** React.js + Vite (frontend), Node.js + Express.js (backend), MongoDB (planned/config scaffolded), CSS styling, REST APIs, Git/GitHub
- **Repo root:** contains `frontend/`, `backend/`, `README.md`, `.gitignore` (no `AGENTS.md` found)
- **Git:** `main` tracks `origin/main`; recent commits show initial setup and UI work; working tree has local modifications in `frontend/public/Home.jsx` and `frontend/public/Home.css` (treat as potential user work).

## Mandatory Project Inspection (before any code change)
Before creating, editing, deleting, or modifying any code:

1. **Read project guidance/docs**
   - Read `AGENTS.md` if it exists.
   - Read root `README.md` and `frontend/README.md` (and any other relevant docs).
2. **Inspect folder structures**
   - Review complete `frontend/` and `backend/` structures (excluding `node_modules`/build artifacts when mapping source).
3. **Inspect frontend implementation**
   - Examine `src/main.jsx`, `src/App.jsx`, routing, layouts, pages, components, and CSS files.
   - Check for duplicate/legacy files (e.g., files under `public/` that mirror `src/` pages).
4. **Inspect backend implementation**
   - Examine `server.js`, `app.js`, config, routes, controllers, models, middleware, utils, and env examples.
5. **Review dependencies/config**
   - Read `frontend/package.json` and `backend/package.json` (scripts, dependencies, module type).
   - Check Vite/ESLint/config files and env usage.
6. **Check Git state**
   - Run `git status --short --branch` and review recent commits (`git log --oneline -n 10`).
   - Identify uncommitted user changes; never overwrite them without explicit instruction.
7. **Verify actual feature state**
   - Identify completed, partial, missing, and broken functionality by reading code (and running safe checks when needed).
   - Never assume a feature is missing without confirming in code.

## Architecture & Conventions (current)
### Frontend (`frontend/`)
- **Entry:** `src/main.jsx` mounts app with `BrowserRouter` and imports `src/styles/global.css`.
- **Routing:** `src/App.jsx` uses `react-router-dom` `Routes`; wraps routes in `src/layouts/MainLayout.jsx`; defines `/` -> `Home` and `*` -> `ComingSoon`.
- **Layouts:** `src/layouts/MainLayout.jsx` (active). `src/components/layout/MainLayout.jsx` is a duplicate; `AdminLayout.jsx`, `AuthLayout.jsx`, `Userlayout.jsx` are empty placeholders.
- **Components:** common components in `src/components/common/` (`Button`, `Container`, `Logo`, `SectionHeading`) and layout components in `src/components/layout/` (`Navbar`, `Footer`).
- **Pages:** public pages in `src/pages/public/` (`Home.jsx`, `ComingSoon.jsx`). `frontend/public/` also contains `Home.jsx`, `Home.css`, `ComingSoon.jsx` copies (legacy/unused by router) — inspect carefully before editing/removing.
- **Styling:** global design tokens/utilities in `src/styles/global.css`; page/component CSS colocated. `src/index.css` and `src/App.css` contain Vite template styles and appear unused by current app flow (confirm before changes).
- **Notable UI state:** Navbar/Footer include links for many planned pages; only `/` is implemented (others fall to `ComingSoon`).

### Backend (`backend/`)
- **Entry:** `server.js` loads env via side-effect import in app and starts Express server.
- **App setup:** `app.js` configures helmet, CORS (`CLIENT_URL` + credentials), JSON/urlencoded parsers, cookie-parser, root welcome route, `/api/health`, 404 handler, and global error handler.
- **Config:** `config/db.js` exists but is currently empty; MongoDB connection not wired into startup.
- **Structure gap:** no `routes/`, `controllers/`, `models/`, `middleware/` (beyond built-ins), or API modules implemented yet.
- **Env:** `.env.example` includes `PORT`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV`; real `.env` exists locally (never expose secrets).

## 9-Phase Development Plan (follow strictly)
### Phase 1 – Project Setup (Mostly Complete)
- Install/configure dev tools; React+Vite frontend; Node+Express backend; GitHub repo; architecture; dependencies; env vars; frontend-backend connectivity baseline.
### Phase 2 – Frontend Design System (UI Foundation Complete)
- Brand identity/logo, global CSS/typography, colors/variables, responsive navbar/dropdowns, footer, reusable buttons/components, cards, main layout, homepage foundation, responsive desktop/tablet/mobile.
### Phase 3 – Public Website Development
- Build all 30 distinct website pages per brief: Home, About, Services overview, individual service detail pages, technology pages, portfolio/case studies, blog listing/details, contact, request-a-quote, FAQ, other required pages. Implement navigation/internal linking, responsive layouts, reuse components.
### Phase 4 – Backend and Database Foundation
- MongoDB connection, DB architecture, Mongoose schemas/models, Express routes, controllers/services, middleware, centralized error handling, request validation, professional backend structure.
### Phase 5 – API Development and Integration
- REST APIs; frontend-backend integration; contact/quote forms; blog/portfolio APIs; loading/error states; Postman-tested endpoints.
### Phase 6 – Authentication and Admin Dashboard
- Admin login/logout, JWT auth, password hashing, role-based authorization, protected routes, admin dashboard, CRUD management (services/projects/portfolio/blogs/categories/inquiries/quotes), dashboard stats.
### Phase 7 – Advanced Functionality
- Form validation, search/filtering, pagination, image upload/management, SEO, security improvements, notifications/feedback, other brief-required features.
### Phase 8 – Testing and Optimization
- Test all 30 pages, frontend-backend integration, auth/authz, CRUD, fix bugs, optimize assets/performance, responsive/security/accessibility checks.
### Phase 9 – Deployment and Final Delivery
- Production env/config, deploy frontend/backend, MongoDB Atlas, production API URLs, live testing, docs update, final GitHub repo prep.

## Mandatory Development Rules
1. Always inspect existing code before making changes.
2. Never overwrite working code unnecessarily.
3. Never recreate an existing component without a valid reason.
4. Preserve existing project architecture.
5. Follow established naming conventions.
6. Reuse existing components and CSS wherever possible.
7. Do not introduce unnecessary dependencies.
8. Never hardcode passwords, API keys, or DB credentials.
9. Write clean, readable, maintainable code.
10. Ensure all new features are responsive.
11. Fix existing errors before introducing dependent functionality.
12. Do not skip phases or implement future-phase features prematurely.
13. Never claim a feature works without verifying it.
14. Do not modify unrelated files.
15. Provide complete updated code for requested files when full-file replacement is appropriate.

## Mandatory Workflow Before Every Task
1. **Understand** the user's requirement.
2. **Identify** the current development phase.
3. **Inspect** all relevant existing files.
4. **Understand** how the existing implementation works.
5. **Identify** the exact files that need modification.
6. **Explain** proposed changes briefly before implementing.
7. **Implement** the requested functionality.
8. **Run** relevant checks/tests.
9. **Report** modified files and verification results.
10. **Update** progress only when a phase milestone is genuinely completed and verified.

## Phase Tracking & Reporting Format
When reporting progress (or when asked for status), use this structure:

- **Current phase:** <phase name/number>
- **Overall status:** Not Started | In Progress | Partially Complete | Completed | Needs Fixing

For each phase include:
- **Status**
- **Completed tasks**
- **Partially completed tasks**
- **Pending tasks**
- **Issues/bugs/risks**
- **Verification status** (what was checked: code inspection, build, lint, API test, manual flow, etc.)

Rules:
- Never mark a phase complete until requirements are implemented and verified.
- Be explicit about assumptions and unverified items.
- Distinguish "exists in code" from "tested and working."

## Initial Activation Behavior (first use in a session/task)
When this skill is activated, **DO NOT immediately modify source code**.

First inspect the entire existing SERNITE project and provide:
1. Project architecture overview
2. Frontend structure
3. Backend structure
4. Existing functionality
5. Completed development phases
6. Incomplete development tasks
7. Missing requirements
8. Existing bugs or potential issues
9. Exact current development phase
10. Recommended next development task

Always compare the actual repository against the 9 development phases above.

## Implementation Notes Specific to This Repo
- **Preserve user changes:** check `git status` first; current local modifications may exist (e.g., `frontend/public/Home.jsx`, `frontend/public/Home.css`).
- **Avoid duplicate-source confusion:** `Home`/`ComingSoon` exist in both `frontend/src/pages/public/` and `frontend/public/`. The app imports from `src/`; confirm which file is intended before edits.
- **Unused/template files:** `frontend/src/index.css`, `frontend/src/App.css`, and Vite template assets may be unused; verify references before deletion.
- **Backend is scaffold-only:** DB connect function and API modules are not implemented; do not claim backend integration is complete.
- **No tests configured:** backend `npm test` is placeholder; frontend has lint/build scripts but no test runner configured.
- **Security:** `.env` is present locally and ignored by root `.gitignore`; never print secrets or commit env files.

## Verification Checklist (use as applicable)
- Frontend: `npm run lint`, `npm run build` (in `frontend/`) after UI/routing changes.
- Backend: start/check `npm run dev` or `npm run start` (in `backend/`) and hit `/` and `/api/health` when backend changes.
- API work: validate request/response shapes, error cases, and auth/validation paths; document manual/Postman verification.
- UI work: confirm responsive behavior (desktop/tablet/mobile) and that nav links/routes resolve correctly.
- Always report what was actually run vs. not run.
