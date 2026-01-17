import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { DeleteTransactionParams } from "../../schemas/transaction.schema";

export const deleteTransaction = async (
	request: FastifyRequest<{ Params: DeleteTransactionParams }>,
	reply: FastifyReply,
): Promise<void> => {
	const userId = request.userId;

	const { id } = request.params;

	if (!userId) {
		return reply.status(401).send({ error: "Usuário não autenticado!" });
	}

	try {
		const deleted = await prisma.transaction.deleteMany({
			where: {
				id,
				userId,
			},
		});

		if (deleted.count === 0) {
			return reply.status(404).send({
				error: "ID da transação não encontrado ou não pertence ao usuário!",
			});
		}

		return reply
			.status(200)
			.send({ message: "Transação Deletada com Sucesso!" });
	} catch (error) {
		request.log.error({ message: "Erro ao Deletar Transação", error });
		return reply
			.status(500)
			.send({ error: "Erro Interno do Servidor ao Deletar a Transação!" });
	}
};
