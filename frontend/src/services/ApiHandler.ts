import { z } from "zod";

// Declare a Zod schema for a successfully fetched stash entry
const StashSuccessSchema = z.object({
  resCode: z.literal("OK"),
  id: z.number().optional(), // The numeric ID of the stash entry
  title: z.string().optional(), // The stash entry's title
  desc: z.string().optional(), // The description of the stash entry
});

// Declare an error schema
const StashErrorSchema = z.object({
  resCode: z.literal("ERR"),
  error: z.string()
});

const StashEntrySchema = z.discriminatedUnion("resCode", [
  StashSuccessSchema,
  StashErrorSchema
]);

// Extract its type
export type StashEntry = z.infer<typeof StashEntrySchema>;

export class ApiHandler {
  public static async read(stashId: number): Promise<StashEntry> {
    // Fetch the specified stash entry
    const res = await fetch(`http://localhost:3000/api/stash/${stashId}`);

    // If the response code returned is not 200-299
    if (!res.ok) {
      throw new Error(`API Request Failed: ${res.status} - ${res.statusText}`)
    }

    const data: unknown = await res.json();

    return StashEntrySchema.parse(data);
  }
}
