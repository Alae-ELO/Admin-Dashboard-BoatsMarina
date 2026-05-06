import { z } from "zod";


const authHeaderSchema = z.object({
  headers: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s.+$/, "Invalid authorization format"),
  }),
});