import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

// Função para validar se a string é um ObjectId válido do MongoDB
const isValidObjectID = (id: string): boolean => ObjectId.isValid(id);

// Gera o array de valores do enum TransactionType dinamicamente
const transactionTypes = Object.values(TransactionType) as [
	string,
	...string[],
];

export const createdTransactionSchema = z.object({
	description: z.string().min(1, "Descrição Obrigatória!"),
	amount: z.number().positive("Valor Inválido!"),
	date: z.coerce.date({
		errorMap: () => ({ message: "Data Inválida!" }),
	}),
	categoryId: z.string().refine(isValidObjectID, {
		message: "Categoria Inválida!",
	}),
	type: z.enum(transactionTypes, {
		errorMap: () => ({ message: "Tipo de Transação Inválida!" }),
	}),
});

export const getTransactionsSchema = z.object({
	month: z.string().optional(),
	year: z.string().optional(),
	type: z
		.enum(transactionTypes, {
			errorMap: () => ({ message: "Tipo de Transação Inválida!" }),
		})
		.optional(),
	categoryId: z
		.string()
		.refine(isValidObjectID, {
			message: "Categoria Inválida!",
		})
		.optional(),
});

export const getTransactionsSummarySchema = z.object({
	month: z.string({ message: "O Mês é Obrigatório!" }),
	year: z.string({ message: "O Ano é Obrigatório!" }),
});

export const getHistoricalTransactionsSchema = z.object({
	month: z.coerce.number().min(1).max(12),
	year: z.coerce.number().min(2000).max(new Date().getFullYear()),
	months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
	id: z.string().refine(isValidObjectID, {
		message: "ID Inválido!",
	}),
});

export type GetTransactionsQuery = z.infer<typeof getTransactionsSchema>;
export type GetTransactionsSummaryQuery = z.infer<
	typeof getTransactionsSummarySchema
>;
export type GetHistoricalTransactionsQuery = z.infer<
	typeof getHistoricalTransactionsSchema
>;
export type DeleteTransactionParams = z.infer<typeof deleteTransactionSchema>;
