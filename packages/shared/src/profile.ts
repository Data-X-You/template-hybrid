import { z } from 'zod';

/**
 * Validation shared by the web and mobile apps, so a form accepts exactly what
 * the database accepts. Keep these in step with the check constraints in
 * supabase/migrations: display_name is at most 80 characters.
 */
export const DISPLAY_NAME_MAX = 80;

export const profileUpdateSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, 'Enter a name.')
    .max(DISPLAY_NAME_MAX, `Use ${DISPLAY_NAME_MAX} characters or fewer.`),
});

export type ProfileUpdate = z.infer<typeof profileUpdateSchema>;
