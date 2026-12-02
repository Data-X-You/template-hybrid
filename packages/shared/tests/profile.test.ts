import { describe, expect, it } from 'vitest';

import { DISPLAY_NAME_MAX, profileUpdateSchema } from '../src/profile';

describe('profileUpdateSchema', () => {
  it('trims the display name', () => {
    expect(profileUpdateSchema.parse({ displayName: '  Ana  ' })).toEqual({ displayName: 'Ana' });
  });

  it('rejects an empty name', () => {
    expect(profileUpdateSchema.safeParse({ displayName: '   ' }).success).toBe(false);
  });

  it('accepts the database limit and rejects one more character', () => {
    const atLimit = 'a'.repeat(DISPLAY_NAME_MAX);
    expect(profileUpdateSchema.safeParse({ displayName: atLimit }).success).toBe(true);
    expect(profileUpdateSchema.safeParse({ displayName: `${atLimit}a` }).success).toBe(false);
  });
});
