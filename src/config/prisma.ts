import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const prismaConnect = async () => {
	try {
		await prisma.$connect();
		console.log("✅ DB Conectado com Sucesso!");
	} catch (error) {
		console.error("❌ Erro ao Conectar ao DB: ", error);
		throw error;
	}
};

export default prisma;
