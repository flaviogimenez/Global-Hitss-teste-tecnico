# 🚀 Como Rodar o Projeto

Guia rápido para configurar e executar a API.

---

## � Pré-requisitos

- **Node.js** (versão 18+)
- **Docker** e **Docker Compose**

---

## ⚙️ Passo a Passo

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=api_db
POSTGRES_PORT=5432

# Database URL (usado pelo Prisma)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/api_db"

# API
PORT=3000
```

### 3. Subir o Banco de Dados com Docker

```bash
docker-compose up -d
```

> Isso irá criar e iniciar um container PostgreSQL em background.

### 4. Executar as Migrações do Prisma

```bash
# Gerar o Prisma Client
npx prisma generate

# Criar as tabelas no banco de dados
npx prisma migrate dev --name init
```

### 5. Rodar a API

```bash
npm run start:dev
```

A API estará disponível em:
- **API**: http://localhost:3000
- **Swagger (Documentação)**: http://localhost:3000/api

---

## 🔄 As 4 Rotas CRUD

| Método   | Endpoint      | Descrição                    |
|----------|---------------|------------------------------|
| `POST`   | `/users`      | Criar novo usuário           |
| `GET`    | `/users`      | Listar todos os usuários     |
| `GET`    | `/users/:id`  | Buscar usuário por ID        |
| `PATCH`  | `/users/:id`  | Atualizar usuário            |
| `DELETE` | `/users/:id`  | Deletar usuário              |

---

## 🧪 Como Testar

### Opção 1: Swagger UI (Recomendado)

1. Acesse: http://localhost:3000/api
2. Clique em uma rota
3. Clique em **"Try it out"**
4. Preencha os dados e clique em **"Execute"**

### Opção 2: cURL

**Criar usuário:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@example.com"}'
```

**Listar usuários:**
```bash
curl http://localhost:3000/users
```

**Buscar por ID:**
```bash
curl http://localhost:3000/users/{id}
```

**Atualizar:**
```bash
curl -X PATCH http://localhost:3000/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name": "João Santos"}'
```

**Deletar:**
```bash
curl -X DELETE http://localhost:3000/users/{id}
```

---