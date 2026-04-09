import { z } from "zod";

const statusEnum = z.enum(["PENDING", "COMPLETED"]);

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  category: z.string().trim().optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1).optional(),
  description: z.string().optional(),
  status: statusEnum.optional(),
  dueDate: z.string().datetime().optional(),
  category: z.string().trim().optional(),
});