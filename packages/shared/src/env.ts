/**
 * Environment checks shared by both apps.
 *
 * There are no defaults and no fallbacks: a missing value throws with the
 * variable's name, the cheapest possible time to find out. Never add a
 * default to make an error go away.
 *
 * Each app reads its own public variables (NEXT_PUBLIC_*, EXPO_PUBLIC_*) with
 * their full literal names so the bundler can inline them, then passes the
 * value here. See apps/web/src/lib/env.ts and apps/mobile/src/lib/env.ts.
 */
export function requireEnv(name: string, value: string | undefined): string {
  if (value === undefined || value.trim() === '') {
    throw new Error(
      `Required environment variable ${name} is not set. Copy .env.example to .env.local in the app and fill it in.`,
    );
  }
  return value;
}
