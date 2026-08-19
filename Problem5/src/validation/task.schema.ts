import { z } from "zod";

export const statusEnum = z.enum(["pending", "in_progress", "completed"]);
export const priorityEnum = z.enum(["low", "medium", "high"]);
const isoDate = z
	.string()
	.regex(/^\d{4}-\d{2}-\d{2}$/, "dueDate must be an ISO date (YYYY-MM-DD)");

export const createTaskSchema = z.object({
	title: z.string().min(1, "title is required"),
	description: z.string().optional(),
	status: statusEnum.optional(),
	priority: priorityEnum.optional(),
	dueDate: isoDate.optional(),
});

export const updateTaskSchema = createTaskSchema
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		message: "at least one field must be provided",
	});

export const listTasksQuerySchema = z.object({
	status: statusEnum.optional(),
	priority: priorityEnum.optional(),
	q: z.string().optional(),
	limit: z.coerce.number().int().positive().max(100).default(20),
	offset: z.coerce.number().int().nonnegative().default(0),
});

export const idParamSchema = z.object({
	id: z.coerce.number().int().positive(),
});
