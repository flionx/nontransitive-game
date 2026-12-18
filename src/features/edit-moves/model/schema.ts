import z from "zod";

export const settingsSchema = z.object({
  moves: z
    .array(
      z.object({
        moveId: z.string(),
        title: z.string().trim().min(1, "Names can't be empty").max(20, "Max 20 characters")
      })
    )
    .min(3, "Add at least 3 moves")
    .refine((moves) => moves.length % 2 === 1, "The number of moves must be odd")
    .refine(
      (moves) => new Set(moves.map((move) => move.title.toLowerCase())).size === moves.length,
      "Names must be unique"
    )
});

export type SettingsValues = z.infer<typeof settingsSchema>;
