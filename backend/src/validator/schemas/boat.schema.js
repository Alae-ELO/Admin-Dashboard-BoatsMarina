import { z } from "zod";

const baseBoatSchema = z.object({
    name: z.string().min(3),
    capacity: z.number().min(1),
    description: z.string().min(200),
    dimensions: z.string().min(2),
    imageUrl: z.string().url(),
    price: z.number().min(5),
    isActive: z.boolean(),
});


const createBoatSchema = z.object({
    body: baseBoatSchema,

});

const updateBoatSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
  body: baseBoatSchema.partial(),
});

const getBoatSchema = z.object({
    params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
});

export {createBoatSchema, updateBoatSchema, getBoatSchema};