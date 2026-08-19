import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { validate } from "../middleware/validate";
import { DrizzleTaskRepository } from "../repositories/task.repository";
import { TaskService } from "../services/task.service";
import {
	createTaskSchema,
	idParamSchema,
	listTasksQuerySchema,
	updateTaskSchema,
} from "../validation/task.schema";

const controller = new TaskController(new TaskService(new DrizzleTaskRepository()));

export const taskRouter = Router();

taskRouter.post("/", validate(createTaskSchema, "body"), controller.create);
taskRouter.get("/", validate(listTasksQuerySchema, "query"), controller.list);
taskRouter.get("/:id", validate(idParamSchema, "params"), controller.getById);
taskRouter.patch(
	"/:id",
	validate(idParamSchema, "params"),
	validate(updateTaskSchema, "body"),
	controller.update,
);
taskRouter.delete("/:id", validate(idParamSchema, "params"), controller.remove);
