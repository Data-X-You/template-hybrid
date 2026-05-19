# template-hybrid

> Data X You — Hybrid monorepo starter

Turborepo · Next.js 16 · Expo 55 · TypeScript 5.8 · Tailwind 4 · Supabase · tRPC v11 · pnpm workspaces

## Quick start

Click **Use this template** on GitHub, create your repo, then:

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
# Fill in Supabase keys, then:
pnpm dev
```

## Structure

```
apps/
  web/          # Next.js 16.1 app → deploys to Vercel
  mobile/       # Expo 55 app → deploys via EAS
packages/
  ui/           # Shared React components (web only)
  types/        # Shared TypeScript types + Zod schemas
```

## Stack

| Layer | Technology |
|---|---|
| Build system | Turborepo 2.x |
| Package manager | pnpm 10 (workspaces) |
| Web framework | Next.js 16.1 (App Router) |
| Mobile framework | Expo 55 / React Native 0.83 |
| Language | TypeScript 5.8 (strict) |
| Styling (web) | Tailwind CSS 4.1 (CSS-first) |
| Database | Supabase (Postgres + RLS) |
| Auth | Supabase Auth |
| API (web) | tRPC v11 + TanStack Query v5 |
| Validation | Zod 3.24 |
| Deploy (web) | Vercel |
| Deploy (mobile) | EAS Build |

## Commands

```bash
pnpm dev          # Start all apps in parallel (Turbo)
pnpm build        # Build all apps
pnpm lint         # ESLint across all packages
pnpm typecheck    # tsc --noEmit across all packages
pnpm test         # Vitest across all packages
pnpm format       # Prettier
```

## Secrets

**apps/web/.env.local**
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

**apps/mobile/.env.local**
```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

**GitHub Actions secrets needed**
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` — web Vercel deployments
- `EXPO_TOKEN` — EAS mobile builds

## Security defaults

- RLS must be enabled on every Supabase table
- Auth via HTTPOnly cookies on web, secure storage on mobile
- All user input validated with Zod before any DB write
- Service role key is server-side only (never in mobile or client code)
