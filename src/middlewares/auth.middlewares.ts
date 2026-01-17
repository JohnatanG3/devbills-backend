import type { FastifyReply, FastifyRequest } from "fastify";
import admin from "firebase-admin";

declare module "fastify" {
	interface FastifyRequest {
		userId?: string; // Adiciona o campo userId ao request
	}
}

export const authMiddleware = async (
	request: FastifyRequest,
	reply: FastifyReply,
): Promise<void> => {
	const authHeader = request.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		reply
			.status(401)
			.send({ error: "Token de Autenticação Não Fornecido ou Inválido!" });
		return;
	}

	const token = authHeader.split(" ")[1];

	try {
		const decodedToken = await admin.auth().verifyIdToken(token);
		request.userId = decodedToken.uid;
	} catch (error) {
		request.log.error("Erro ao Verificar o Token:", error);
		reply.code(401).send({
			error: "Token de Autenticação Inválido ou Expirado!",
			details: error instanceof Error ? error.message : "Erro desconhecido",
		});
	}
};
