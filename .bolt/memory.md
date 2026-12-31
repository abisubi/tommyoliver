# Project memory

## Product intent & audience

- **Tommy Oliver** — AI-powered personal life & project management workspace.
- Single-user-per-account app; strict data isolation per user is a core requirement.
- Core domains: projects (with status), tasks (due dates, priority), notes/journal, AI assistant; habits/goals deferred to a later phase.
- Owner is a beginner — explanations in simple language; project must remain modular, responsive, secure, beginner-friendly.
- Agreed stack: React + TypeScript (Vite), Tailwind CSS, Supabase (Postgres, auth, server functions), GitHub for version control.
- Implementation phases: 1) Foundation ✅ → 2) Auth ✅ → 3) DB + Notes end-to-end → 4) Projects & Tasks + Dashboard → 5) AI Assistant → 6) Polish → 7) Launch prep.

## Brand personality & voice

- Calm, focused productivity feel (Linear/Notion reference); professional but approachable.
- In-app voice: friendly, encouraging, uncluttered.

## Visual design & UX direction

- Neutral palette with a single accent color; 8px spacing system; smooth transitions.
- Fully responsive: sidebar layout on desktop, bottom navigation on mobile.
- Shared components: layout shell, task/project cards, note editor, modals, empty states, loading spinners.
- Auth UX pattern: loading spinners during session checks; clear error messages for failed sign-in.
- Empty/loading/error states treated as first-class; user text rendered as plain text only (no raw HTML).
- Avoid extra UI/icon/theme libraries; lucide-react icons per `.bolt/prompt`.

## Decisions, constraints & rationale

- Data model: `profiles`, `projects`, `tasks`, `notes`, `ai_chats`; every table carries `user_id`; tasks cascade-delete with their project.
- RLS on every table with ownership-checking policies — primary safety net, verified via live tests.
- **Auth (Phase 2 complete):** Supabase email+password, tested live; registration, login, logout, password reset (email link + change-in-Settings), persistent sessions, protected routes — all pages require sign-in.
- **DB trigger auto-creates a profile row on every new signup** (`handle_new_user`), covering direct Supabase signups bypassing the app.
- **Security hardening (Phase 2.5, complete):** `handle_new_user` revoked public/authenticated `EXECUTE` (it's trigger-only; default Postgres grants were a linter finding). All 14 policies hardened to reject anonymous sessions (Supabase anonymous sign-ins share the `authenticated` role), so RLS now requires both a verified account and ownership. Scanner re-run: zero warnings; permission-only changes, no data touched.
- Profile management in Settings: display name, initials, email, member-since date, sign-out.
- Architecture: browser → Supabase CRUD; AI via server-side Supabase Edge Function so the AI provider key stays server-only; AI never touches the DB directly — only a minimal structured context summary (today's tasks, active projects).
- AI conversations persisted to `ai_chats`; Phase 1 AI scope is Q&A chat about tasks/projects; later: project→task breakdown, note summaries, daily planning.
- Performance: paginated fetches, indexed filter columns.
- Dependencies minimal (no extra packages unless necessary).
- Secrets: AI keys only as encrypted server secrets, never client-side. No secrets in app code or memory. Test accounts/scripts cleaned up after verification runs.

## Open questions & assumptions

- Password-reset email uses Supabase's built-in dev sender (owner's email only); proper email sender needed at launch prep (Phase 7).
- AI provider undecided (OpenAI vs Anthropic vs other) — must be chosen before Phase 5; user supplies their own key as a server secret.
- Assumes single-user usage only (no sharing) for v1.
- Habit/goal tracking scope not yet defined.
- Whether notes need rich text beyond simple formatting is unconfirmed.