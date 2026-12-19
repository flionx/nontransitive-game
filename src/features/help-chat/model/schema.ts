import z from "zod";

export const chatRequestSchema = z.object({
  moves: z
    .array(z.string().trim().min(1).max(20))
    .min(3)
    .max(101)
    .refine((moves) => moves.length % 2 === 1),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(4000)
      })
    )
    .min(1)
    .max(20)
    .refine((messages) => messages.at(-1)?.role === "user")
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
