import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/app-error";

export function errorHandler(
	err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
) {
	if (err instanceof AppError) {
		res.status(err.statusCode).json({ error: err.name, message: err.message });
		return;
	}
	console.error(err);
	res.status(500).json({ error: "InternalServerError", message: "Something went wrong" });
}

export function notFound(_req: Request, res: Response) {
	res.status(404).json({ error: "NotFound", message: "Route not found" });
}
