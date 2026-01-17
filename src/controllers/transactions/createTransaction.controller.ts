import type { TransactionType } from "@prisma/client";
import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import { createdTransactionSchema } from "../../schemas/transaction.schema";

const createTransaction = async (
	request: FastifyRequest,
	reply: FastifyReply,
): Promise<void> => {
	const userId = request.userId;

	if (!userId) {
		return reply.status(401).send({ error: "Usuário Não Autenticado!" });
	}

	const result = createdTransactionSchema.safeParse(request.body);

	if (!result.success) {
		const errorMessage =
			result.error.errors[0].message || "Validação Inválida!";

		return reply.status(400).send({ error: errorMessage });
	}

	const transaction = result.data;

	try {
		const category = await prisma.category.findFirst({
			where: {
				id: transaction.categoryId,
				type: transaction.type as TransactionType,
			},
		});

		if (!category) {
			return reply.status(400).send({ error: "Categoria Inválida!" });
		}

		const newTransaction = await prisma.transaction.create({
			data: {
				...transaction,
				userId,
				date: new Date(transaction.date),
				type: transaction.type as TransactionType,
			},
			include: {
				category: true,
			},
		});

		reply.status(201).send(newTransaction);
	} catch (error) {
		request.log.error("Erro ao Criar Transação!", error);
		return reply.status(500).send({ error: "Erro Interno do Servidor!" });
	}
};

export default createTransaction;
