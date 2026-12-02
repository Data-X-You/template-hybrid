## Summary

<!-- What does this change, and why? -->

## Type of change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Refactor
- [ ] Documentation / chore

## Affected areas

- [ ] Web app (`apps/web`)
- [ ] Mobile app (`apps/mobile`)
- [ ] Shared code and database types (`packages/shared`, `packages/db`)
- [ ] Database (`supabase`)
- [ ] Docs (`docs`, `CLAUDE.md`, `README.md`)
- [ ] CI and repo config (`.github`, `package.json`, `pnpm-workspace.yaml`, `turbo.json`)

## Tested on

- [ ] Web, in the Vercel preview, at phone width too
- [ ] iOS (simulator or device)
- [ ] Android (emulator or device)

## Checklist

- [ ] `pnpm check` passes (format, lint, typecheck, tests, copy rules)
- [ ] New tables have RLS, grants, policies and a test in `supabase/tests/`
- [ ] `pnpm db:types` re-run and committed after schema changes
- [ ] No secrets committed; new env vars added to the app's `.env.example`, Vercel and EAS
- [ ] Native change to the mobile app (package with native code, plugin, permission)? A new development build is needed
- [ ] Docs and `CLAUDE.md` updated if a decision or the phase changed
- [ ] No AI attribution in commits or in this description

## Screenshots

<!-- For UI changes: before and after, on each platform that changed. -->

## Related issues

<!-- Closes #123 -->
