import { and, count, desc, eq, like } from "drizzle-orm";
import { db } from "../db/client";
import { type NewTask, type Task, tasks } from "../db/schema";

export interface TaskFilters {
	status?: string;
	priority?: string;
	q?: string;
	limit: number;
	offset: number;
}

export type CreateTaskInput = Omit<NewTask, "id" | "createdAt" | "updatedAt">;
export type UpdateTaskInput = Partial<CreateTaskInput>;

export interface TaskRepository {
	create(data: CreateTaskInput): Promise<Task>;
	findMany(filters: TaskFilters): Promise<{ items: Task[]; total: number }>;
	findById(id: number): Promise<Task | undefined>;
	update(id: number, data: UpdateTaskInput): Promise<Task | undefined>;
	delete(id: number): Promise<boolean>;
}

export class DrizzleTaskRepository implements TaskRepository {
	async create(data: CreateTaskInput): Promise<Task> {
		const now = new Date();
		const [row] = await db
			.insert(tasks)
			.values({ ...data, createdAt: now, updatedAt: now })
			.returning();
		return row;
	}

	async findMany(filters: TaskFilters): Promise<{ items: Task[]; total: number }> {
		const conditions = [
			filters.status ? eq(tasks.status, filters.status) : undefined,
			filters.priority ? eq(tasks.priority, filters.priority) : undefined,
			filters.q ? like(tasks.title, `%${filters.q}%`) : undefined,
		].filter((c): c is NonNullable<typeof c> => c !== undefined);
		const where = conditions.length ? and(...conditions) : undefined;

		const items = await db
			.select()
			.from(tasks)
			.where(where)
			.orderBy(desc(tasks.createdAt))
			.limit(filters.limit)
			.offset(filters.offset);

		const [{ value: total }] = await db
			.select({ value: count() })
			.from(tasks)
			.where(where);

		return { items, total };
	}

	async findById(id: number): Promise<Task | undefined> {
		const [row] = await db.select().from(tasks).where(eq(tasks.id, id));
		return row;
	}

	async update(id: number, data: UpdateTaskInput): Promise<Task | undefined> {
		const [row] = await db
			.update(tasks)
			.set({ ...data, updatedAt: new Date() })
			.where(eq(tasks.id, id))
			.returning();
		return row;
	}

	async delete(id: number): Promise<boolean> {
		const result = await db.delete(tasks).where(eq(tasks.id, id)).returning({ id: tasks.id });
		return result.length > 0;
	}
}
