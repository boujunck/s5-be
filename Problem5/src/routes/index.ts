import { Router } from "express";
import { taskRouter } from "./task.routes";

export const router = Router();
router.use("/tasks", taskRouter);
