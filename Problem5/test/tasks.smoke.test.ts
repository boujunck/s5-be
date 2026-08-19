import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";

const app = createApp();

describe("Tasks CRUD", () => {
	let createdId: number;

	it("creates a task", async () => {
		const res = await request(app)
			.post("/api/tasks")
			.send({ title: "Write README", priority: "high" });
		expect(res.status).toBe(201);
		expect(res.body.title).toBe("Write README");
		createdId = res.body.id;
	});

	it("rejects an invalid create payload", async () => {
		const res = await request(app).post("/api/tasks").send({});
		expect(res.status).toBe(400);
	});

	it("lists tasks filtered by priority", async () => {
		const res = await request(app).get("/api/tasks").query({ priority: "high" });
		expect(res.status).toBe(200);
		expect(res.body.data.length).toBeGreaterThan(0);
	});

	it("gets a task by id", async () => {
		const res = await request(app).get(`/api/tasks/${createdId}`);
		expect(res.status).toBe(200);
		expect(res.body.id).toBe(createdId);
	});

	it("returns 404 for a missing task", async () => {
		const res = await request(app).get("/api/tasks/999999");
		expect(res.status).toBe(404);
	});

	it("updates a task", async () => {
		const res = await request(app)
			.patch(`/api/tasks/${createdId}`)
			.send({ status: "completed" });
		expect(res.status).toBe(200);
		expect(res.body.status).toBe("completed");
	});

	it("deletes a task", async () => {
		const del = await request(app).delete(`/api/tasks/${createdId}`);
		expect(del.status).toBe(204);

		const check = await request(app).get(`/api/tasks/${createdId}`);
		expect(check.status).toBe(404);
	});
});
