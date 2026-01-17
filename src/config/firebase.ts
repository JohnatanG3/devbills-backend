import admin from "firebase-admin";
import { env } from "./env";

const initializeFirebaseAdmin = (): void => {
	if (admin.apps.length > 0) return;

	const { FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, FIREBASE_CLIENT_EMAIL } =
		env;

	if (!FIREBASE_PROJECT_ID || !FIREBASE_PRIVATE_KEY || !FIREBASE_CLIENT_EMAIL) {
		throw new Error(
			"🚨 Falha ao inicializar o Firebase Admin: Variáveis de ambiente do Firebase não estão definidas!",
		);
	}

	try {
		admin.initializeApp({
			credential: admin.credential.cert({
				projectId: FIREBASE_PROJECT_ID,
				privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
				clientEmail: FIREBASE_CLIENT_EMAIL,
			}),
		});
	} catch (error) {
		console.error("🚨 Erro ao Inicializar o Firebase Admin:", error);
		process.exit(1);
	}
};

export default initializeFirebaseAdmin;
