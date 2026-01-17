# DevBills API

Backend da aplicação **DevBills**, um sistema de controle financeiro pessoal para gerenciamento de receitas e despesas.

Projeto desenvolvido com foco em boas práticas de **API REST**, segurança, organização de código e persistência de dados em banco relacional.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- JWT (Autenticação)
- bcrypt (Hash de senhas)
- Biome (Lint e Formatter)

---

## 📂 Estrutura do Projeto

```bash
src/
 ├── controllers/
 ├── routes/
 ├── middlewares/
 ├── services/
 ├── utils/
 └── server.ts

prisma/
 ├── schema.prisma
 └── migrations/

```

## 🔐 Funcionalidades

- Cadastro de usuários
- Autenticação com JWT
- Criptografia de senhas
- CRUD de receitas e despesas
- Organização por categorias
- Validação de dados
- Middleware de autenticação
- Integração com banco de dados relacional

---

## 🔗 Repositório do Frontend

Interface do DevBills: https://github.com/JohnatanG3/devbills-frontend

---

## ⚙️ Requisitos

- Node.js (versão recomendada: 20.x LTS)
- PostgreSQL
- PNPM, NPM ou Yarn

---

## 🔐 Variáveis de Ambiente

Este projeto utiliza variáveis de ambiente para configuração do servidor, banco de dados e integração com o Firebase.

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`.

Exemplo:

```env
PORT=3000
DATABASE_URL="postgresql://usuario:senha@localhost:5432/devbills"
NODE_ENV=development

FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
```

---

## ✨ Como Contribuir com o projeto

Se você quiser contribuir com este projeto, siga estas etapas:

1. Faça um fork do repositório.
2. Crie uma nova branch (`git checkout -b feature/nova-feature`).
3. Faça commit das suas alterações (`git commit -am 'Adiciona nova feature'`).
4. Faça push para a branch (`git push origin feature/nova-feature`).
5. Crie um novo Pull Request.

---
## 🧪 Observações

- Projeto não possui deploy em produção
- Desenvolvido para fins de estudo e portfólio
- O objetivo é demonstrar domínio de backend, arquitetura e boas práticas.
- Utilizado em conjunto com o frontend DevBills

--- 

## 👨‍💻 Autor

Desenvolvido por [JohnatanG3](https://github.com/JohnatanG3).

## ✉️ Contato

Se você tiver alguma dúvida ou sugestão, sinta-se à vontade para entrar em contato comigo:

- **GitHub:** [JohnatanG3](https://github.com/JohnatanG3)
- **LinkedIn:** [Johnatan Vieira](https://www.linkedin.com/in/johnatan-felipe-vieira/)
- **E-mail:** johnatan.g3@protonmail.com
