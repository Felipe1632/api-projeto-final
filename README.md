# BarberHub API — Agendamento de Serviços

API REST desenvolvida em Node.js, Express, Prisma e PostgreSQL para gerenciamento de categorias e serviços de barbearia, com autenticação via JWT e deploy em produção.

## URL em Produção

- **Base URL:** `https://barberhub-api-0tdj.onrender.com`
- **Health Check:** `https://barberhub-api-0tdj.onrender.com/health`

## Tecnologias

- Node.js + Express
- Prisma ORM + PostgreSQL (Neon)
- Autenticação com `bcryptjs` e `jsonwebtoken` (JWT)
- CORS habilitado (`cors`)
- Hospedagem no Render

## Rotas da API

### Autenticação
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/cadastro` | Público | Cadastra um novo usuário |
| `POST` | `/api/auth/login` | Público | Autentica e retorna o token JWT |
| `GET` | `/api/auth/me` | Protegida (Bearer) | Retorna os dados do usuário autenticado |

### Categorias
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categorias` | Público | Lista todas as categorias |
| `POST` | `/api/categorias` | Protegida (Bearer) | Cadastra uma nova categoria |

### Serviços
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/servicos` | Público | Lista todos os serviços |
| `GET` | `/api/servicos/:id` | Público | Busca um serviço pelo ID |
| `POST` | `/api/servicos` | Protegida (Bearer) | Cadastra um novo serviço |
| `PUT` | `/api/servicos/:id` | Protegida (Bearer) | Atualiza um serviço existente |
| `DELETE` | `/api/servicos/:id` | Protegida (Bearer) | Remove um serviço |

## Como rodar localmente

1. Clone o repositório e instale as dependências:
   ```bash
   npm install