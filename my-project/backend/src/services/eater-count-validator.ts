import { z } from "zod";

export const eaterCountSchema = z.object({
  eaterCount: z.number().int().min(1),
  language: z.enum(["en", "de"]).default("en")
});

export function validateEaterCount(value: unknown):
  | { success: true; eaterCount: number; language: "en" | "de" }
  | { success: false; message: string } {
  const language = typeof value === "object" && value !== null
    ? (value as { language?: unknown }).language
    : undefined;
  const eaterCountValue = typeof value === "object" && value !== null
    ? (value as { eaterCount?: unknown }).eaterCount
    : value;
  const result = eaterCountSchema.safeParse({
    eaterCount: eaterCountValue,
    language
  });
  if (!result.success) {
    return {
      success: false,
      message: "Eater count must be a positive whole number."
    };
  }
  return {
    success: true,
    eaterCount: result.data.eaterCount,
    language: result.data.language
  };
}
