import { z } from "zod";

// Zod schema for use in forms
export const stashSchema = z.object({
  // Stash ID
  stashId: z.coerce.number().int().min(1),
  // Stash Title
  title: z.string().trim().min(1).max(20),
  // Stash description
  desc: z.string().trim().min(1).max(100)
});

// Stash Types
export type StashInput = z.input<typeof stashSchema>;
export type Stash = z.output<typeof stashSchema>;
