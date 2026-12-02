# Phase plan

Each phase ends with something the owner can see and use.

## Phase 0: Foundations

### Tasks

- [ ] Repo created from the template; placeholders renamed
- [ ] Supabase dev project created and linked; first migration pushed
- [ ] Vercel project connected (Root Directory `apps/web`); environment variables set
- [ ] EAS project connected (`eas init` in `apps/mobile`); environment variables set for each EAS environment
- [ ] Sign-in email template pasted into the Supabase dashboard
- [ ] CI green on `main`; branch protection on

### Acceptance criteria

- `pnpm check` and `pnpm build` pass locally and in CI.
- A push to `main` deploys the web app; a pull request gets a preview.
- A development build runs on an iPhone and an Android phone, and the owner can sign in with an emailed code.

## Phase 1: TODO

### Tasks

- [ ] TODO

### Acceptance criteria

- TODO

## Definition of done (every phase)

- Format, lint, typecheck, tests and the copy check pass.
- Every new table has RLS, grants, policies and a passing policy test.
- `CLAUDE.md` "Where we are" and these docs are updated.
