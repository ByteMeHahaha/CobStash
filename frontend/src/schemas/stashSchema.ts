import { z } from "zod";

// Stash Zod schema for use in forms
export const stashSchema = z.object({
  // Stash ID
  stashId: z.coerce
    // Stash ID must be a number
    .number({ error: "Stash ID is required" })
    .int({ error: "Stash ID cannot contain decimals" }) // Ensure stash ID is a decimal
    .min(1, "Stash ID must be at least 1"), // Ensure a minimum of 1
  // Stash Title
  title: z.string()
    .trim() // Trim trailing and leading whitespace
    .min(1, "Title must be at least 1 character")
    .max(20, "Title too long! Must be no longer than 20 characters"),
  // Stash description
  desc: z.string()
    .trim() // Trim trailing and leading whitespace
    .min(1, "Description must be at least 1 character")
    .max(100, "Description too long! Must be no longer than 100 characters")
});

// Stash Types
export type StashInput = z.input<typeof stashSchema>;
export type Stash = z.output<typeof stashSchema>;
