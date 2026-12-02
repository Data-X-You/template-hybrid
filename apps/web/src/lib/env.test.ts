import { afterEach, describe, expect, it, vi } from 'vitest';

import { siteUrl, supabaseEnv } from './env';

describe('siteUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('drops trailing slashes', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com/');
    expect(siteUrl()).toBe('https://example.com');
  });
});

describe('supabaseEnv', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('names the missing variable', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', '');
    expect(() => supabaseEnv()).toThrow(/NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
  });
});
