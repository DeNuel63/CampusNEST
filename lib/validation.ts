import { z } from "zod";

export const hostelFiltersSchema = z.object({
  q: z.string().optional(),
  gender: z.enum(["male", "female", "mixed"]).optional(),
  amenity: z.string().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  sort: z.enum(["newest", "price_asc", "price_desc", "available"]).optional()
});

export const favoriteCreateSchema = z.object({
  hostelId: z.string().min(1)
});

export const bookingCreateSchema = z.object({
  hostelId: z.string().min(1),
  unitId: z.string().min(1),
  paymentMode: z.enum(["online", "offline"])
});

export const roommateRequestCreateSchema = z.object({
  hostelId: z.string().min(1),
  gender: z.enum(["male", "female", "no_preference"]),
  age: z.coerce.number().int().min(16).max(80),
  university: z.string().min(2),
  course: z.string().min(2),
  sleepSchedule: z.enum(["early_bird", "night_owl", "flexible"]),
  noisePreference: z.enum(["quiet", "social", "no_preference"]),
  cleanliness: z.enum(["very_tidy", "average", "relaxed"]),
  bio: z.string().min(10).max(200)
});

export const landlordReviewSchema = z.object({
  action: z.enum(["approve", "reject", "deactivate", "reactivate"]),
  rejectionNote: z.string().max(500).optional()
});

export async function parseJson<T>(request: Request, schema: z.ZodType<T>) {
  const body = await request.json().catch(() => null);
  return schema.safeParse(body);
}
