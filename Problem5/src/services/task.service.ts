import { NotFoundError } from "../errors/app-error";
import type {
	CreateTaskInput,
	TaskFilters,
	TaskRepository,
	UpdateTaskInput,
} from "../repositories/task.repository";

export class TaskService {
	constructor(private readonly repo: TaskRepository) {}

	create(data: CreateTaskInput) {
		return this.repo.create(data);
	}

	list(filters: TaskFilters) {
		return this.repo.findMany(filters);
	}

	async getById(id: number) {
		const task = await this.repo.findById(id);
		if (!task) throw new NotFoundError(`Task ${id} not found`);
		return task;
	}

	async update(id: number, data: UpdateTaskInput) {
		const task = await this.repo.update(id, data);
		if (!task) throw new NotFoundError(`Task ${id} not found`);
		return task;
	}

	async remove(id: number) {
		const deleted = await this.repo.delete(id);
		if (!deleted) throw new NotFoundError(`Task ${id} not found`);
	}
}
