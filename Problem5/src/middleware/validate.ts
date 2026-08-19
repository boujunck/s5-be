import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { ZodType } from "zod";

type Source = "body" | "query" | "params";

export const validate =
	(schema: ZodType, source: Source): RequestHandler =>
	(req: Request, res: Response, next: NextFunction) => {
		const result = schema.safeParse(req[source]);
		if (!result.success) {
			res.status(400).json({
				error: "ValidationError",
				details: result.error.issues.map((issue) => ({
					path: issue.path.join("."),
					message: issue.message,
				})),
			});
			return;
		}
		res.locals[source] = result.data;
		next();
	};
