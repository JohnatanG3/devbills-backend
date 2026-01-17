import cors from "@fastify/cors";
import type { FastifyInstance } from "fastify";
import fastify from "fastify";
import { env } from "./config/env";
import routes from "./routes";

const app: FastifyInstance = fastify({
	logger: {
		level: env.NODE_ENV === "dev" ? "info" : "error",
	},
});

app.register(cors, {
	origin: env.FRONTEND_URL,
	methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
});

app.register(routes, { prefix: "/api" });

export default app;
