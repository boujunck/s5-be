import express from "express";
import { errorHandler, notFound } from "./middleware/error-handler";
import { router } from "./routes";

export function createApp() {
	const app = express();
	app.use(express.json());
	app.use("/api", router);
	app.use(notFound);
	app.use(errorHandler);
	return app;
}
