import { z } from "zod";

export const createRecordSchema = z.object({
  amount: z.coerce
    .number({ message: "Amount must be a number" })
    .positive("Amount must be positive"),
  type: z.enum(["income", "expense"], {
    message: "Type must be either 'income' or 'expense'",
  }),
  category: z
    .string({ message: "Category is required" })
    .min(3, "Category must be at least 3 characters"),
  date: z
    .string()
    .optional()
    .refine((date) => {
      return !isNaN(Date.parse(date));
    }, "Invalid date format"),
  notes: z.string().optional(),
});

export const updateRecordSchema = z.object({
  amount: z.coerce
    .number({ message: "Amount must be a number" })
    .positive("Amount must be positive")
    .optional(),
  type: z
    .enum(["income", "expense"], {
      message: "Type must be either 'income' or 'expense'",
    })
    .optional(),
  category: z
    .string()
    .min(3, "Category must be at least 3 characters")
    .optional(),
  date: z
    .string()
    .refine((date) => {
      return !isNaN(Date.parse(date));
    }, "Invalid date format")
    .optional(),
  notes: z.string().optional(),
});
