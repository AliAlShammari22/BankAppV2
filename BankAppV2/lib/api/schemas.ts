import { z } from "zod";

export const accountSchema = z.object({
  id: z.string(),
  name: z.string(),
  number: z.string(),
  balance: z.number(),
  currency: z.string().default("USD"),
});

export const accountsResponseSchema = z.object({
  data: z.array(accountSchema),
});

export type Account = z.infer<typeof accountSchema>;


