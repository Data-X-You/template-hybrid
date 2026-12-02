# CLAUDE.md

Standing rules for every session in this repository. Fill in the TODOs when the project starts, and keep "Where we are" current. Work in `apps/mobile` also loads `apps/mobile/CLAUDE.md`, which brings in the Expo guidance (`AGENTS.md`).

## What this is

TODO: one paragraph. Who it is for, what the website does, what the app does, and what is out of scope.

## Where we are

- **Done:** nothing yet. The repo is a fresh copy of the Data X You hybrid template: a Next.js web app, an Expo app with email code sign-in, shared packages, a `profiles` table with its access-rule test, CI.
- **Next:** Phase 0 in `docs/03-PHASE-PLAN.md`.

## The docs are the contract

Read `docs/` before proposing changes. `docs/00-README.md` is the map. The ADRs in `docs/02-ARCHITECTURE.md` are decisions, not suggestions: if you believe one is wrong, say so and stop; do not quietly build something different. `docs/04-OPEN-QUESTIONS.md` lists what is deliberately unresolved. Anything deferred gets written there, not left in your head.

## Where things live

- `apps/web/`: the website (Next.js App Router). `src/lib/supabase/` holds the browser, server, admin and session clients; `src/proxy.ts` refreshes the session (Next.js 16 renamed middleware to proxy); `src/lib/site.ts` holds the business facts.
- `apps/mobile/`: the app (Expo Router). `src/app/_layout.tsx` holds the splash screen and the sign-in guard; `(tabs)/` is the signed-in app.
- `packages/shared/` (`@repo/shared`): code both apps need to agree on: environment checks, brand tokens, Zod schemas that mirror database constraints. No screen, browser or device code.
- `packages/db/` (`@repo/db`): generated database types. Never edit `database.types.ts` by hand.
- `supabase/`: migrations, access-rule tests and the sign-in email, for both apps.
- `scripts/`: repo checks. Keep scripts as files here rather than long inline commands.

## How we work

- Check before finishing: `pnpm check` (format, lint, typecheck, tests, copy rules) and `pnpm build`.
- Run workspace commands from the root. Use filters for one package: `pnpm --filter web test`.
- Mobile: add packages with `npx expo install` from `apps/mobile`, never a plain add. Fetch the current Expo docs before touching an Expo API. A change to native code needs a new development build; say so when you make one.
- Web: Server Components by default; add `'use client'` only where needed.
- React is pinned to the exact version React Native is built for, in both apps. Never let the two apps drift onto different React versions.
- Validate every input with Zod before it reaches the database. When both apps accept the same input, the schema lives in `packages/shared`.
- Small commits, one logical change each. The message says what and why.
- Work on a branch and open a pull request. CI must pass before merging to `main`.
- Do not delete users, files or data without asking the owner first.

## Attribution

Never add AI attribution anywhere. No Co-Authored-By trailers, no "Generated with Claude Code", no robot emoji, no "AI-assisted" notes: not in commit messages, pull request descriptions, code comments, README files or docs. `.claude/settings.json` turns off the automatic trailers, and the commit-msg hook and CI reject them. This rule also covers text you write yourself.

## Database rules

- Every schema change is a migration file under `supabase/migrations/`. Never click-edit the schema in the Supabase dashboard.
- **Every new table needs, in the same PR:** RLS enabled (nothing readable by default), explicit GRANTs (new Supabase projects grant the API roles nothing), explicit policies, and a test in `supabase/tests/` that tries each operation as each role. A table without a passing test is treated as an open table. Copy `profiles` as the pattern.
- Use `(select auth.uid())` in policies; never hard-code ids.
- After a schema change, run `pnpm db:types` and commit `packages/db/src/database.types.ts`. Update any shared schema in `packages/shared` that mirrors a changed constraint.
- Push to production only deliberately: `supabase db push --dry-run` first, and confirm which project is linked.

## Environment and secrets

- Environment values have no fallbacks by design (`requireEnv` in `packages/shared`). Missing configuration must fail loudly; never add a default to make an error go away.
- Only the publishable key reaches the browser or the app. The secret key is used only in `apps/web/src/lib/supabase/admin.ts`, which imports `server-only`. Everything in the mobile app is public; anything it needs a secret for runs in a Supabase Edge Function. Never print or commit a secret.
- Each app has its own `.env.local`, pointing at the dev project. Vercel and EAS hold the deployed values.

## Copy

User-facing copy never uses em dashes (owner preference). Use a period, comma or colon instead. This covers page and screen text, titles, meta descriptions, alerts, form labels, emails, the app name and store listing, and any string a person can see. Code comments and docs are exempt. `pnpm check:copy` enforces it in both apps, `apps/mobile/app.json` and `packages/shared`.

## Services and decisions

- GitHub: `Data-X-You/TODO`. Vercel project: TODO. Domain: TODO. Expo project: TODO. Bundle id and package: `com.dataxyou.TODO`.
- Supabase project refs: dev `TODO`, prod `TODO`.
- Email: sign-in codes, never links. Custom SMTP through Resend before launch; the template is `supabase/templates/sign-in-code.html`.
- Things only the owner can do: TODO (domain and DNS, Apple and Google developer accounts, store listings, paid accounts, legal pages, anything customer-facing that needs their voice).
