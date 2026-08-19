import type { Request, Response } from "express";
import type { TaskService } from "../services/task.service";

export class TaskController {
	constructor(private readonly service: TaskService) {}

	create = async (_req: Request, res: Response) => {
		const task = await this.service.create(res.locals.body);
		res.status(201).json(task);
	};

	list = async (_req: Request, res: Response) => {
		const { limit, offset, ...rest } = res.locals.query;
		const { items, total } = await this.service.list({ limit, offset, ...rest });
		res.json({ data: items, total, limit, offset });
	};

	getById = async (_req: Request, res: Response) => {
		const task = await this.service.getById(res.locals.params.id);
		res.json(task);
	};

	update = async (_req: Request, res: Response) => {
		const task = await this.service.update(res.locals.params.id, res.locals.body);
		res.json(task);
	};

	remove = async (_req: Request, res: Response) => {
		await this.service.remove(res.locals.params.id);
		res.status(204).send();
	};
}
