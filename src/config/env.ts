import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
	PORT: z.coerce.number().int().min(1).max(65535).default(3001),
	DATABASE_URL: z.string().min(5, "DATABASE_URL é Obrigatório!"),
	NODE_ENV: z.enum(["dev", "test", "prod"], {
		message: "NODE_ENV deve ser 'dev', 'test' ou 'prod'!",
	}),
	FRONTEND_URL: z.string().url("FRONTEND_URL inválida!"),

	//Firebase
	FIREBASE_PROJECT_ID: z.string().optional(),
	FIREBASE_PRIVATE_KEY: z.string().optional(),
	FIREBASE_CLIENT_EMAIL: z.string().optional(),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
	console.error("🚨 Variáveis de Ambiente INVÁLIDAS!");
	process.exit(1);
}

export const env = _env.data;
