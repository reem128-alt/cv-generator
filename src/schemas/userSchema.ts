import { z } from "zod";

export const userSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
});

export type User = z.infer<typeof userSchema>;
