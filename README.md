# BarberHub — Catálogo e Agendamento de Serviços

Sistema web completo para exibição e gerenciamento de serviços de barbearia. Visitantes podem navegar pelo catálogo, filtrar serviços por categoria, ordenar por preço ou duração e visualizar detalhes completos de cada atendimento. Usuários autenticados têm acesso ao painel administrativo para cadastrar, editar e excluir serviços e categorias.

**Autor:** Felipe Souza 
**Curso:** Desenvolvimento Web — SENAI Londrina/PR  

---

## Endereços Publicados

- **Front-end (Vercel):** https://barber-hub-green.vercel.app
- **API Back-end (Render):** https://barberhub-api-0tdj.onrender.com
- **Health Check da API:** https://barberhub-api-0tdj.onrender.com/health

---

## Tecnologias Utilizadas

### Front-end
- **Next.js** (App Router)
- **React** (Hooks e gerenciamento de estado)
- **CSS Modules** (estilização componentizada e responsiva)

### Back-end e Banco de Dados
- **Node.js** + **Express** (API REST em JSON)
- **Prisma ORM** + **PostgreSQL** (Neon)
- **JSON Web Token (JWT)** (autenticação e proteção de rotas)
- **bcryptjs** (criptografia de senhas com hash)
- **CORS** (integração segura entre front-end e API)

---

## Rotas da API

Base URL em produção: `https://barberhub-api-0tdj.onrender.com/api`

### Autenticação
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/cadastro` | Público | Cadastra um novo usuário (`201`, `400`, `409`) |
| `POST` | `/api/auth/login` | Público | Autentica o usuário e retorna o token JWT (`200`, `400`, `401`) |
| `GET` | `/api/auth/me` | Protegida (Bearer) | Retorna os dados do usuário logado (`200`, `401`) |

### Categorias
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categorias` | Público | Lista todas as categorias (`200`) |
| `POST` | `/api/categorias` | Protegida (Bearer) | Cadastra uma nova categoria (`201`, `400`, `401`) |
| `PUT` | `/api/categorias/:id` | Protegida (Bearer) | Atualiza uma categoria existente (`200`, `400`, `401`, `404`) |
| `DELETE` | `/api/categorias/:id` | Protegida (Bearer) | Exclui uma categoria sem serviços vinculados (`204`, `401`, `404`, `409`) |

### Serviços
| Método | Rota | Acesso | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/servicos` | Público | Lista os serviços com filtro opcional `?categoria=ID` (`200`) |
| `GET` | `/api/servicos/:id` | Público | Exibe os detalhes de um serviço específico (`200`, `404`) |
| `POST` | `/api/servicos` | Protegida (Bearer) | Cadastra um novo serviço (`201`, `400`, `401`) |
| `PUT` | `/api/servicos/:id` | Protegida (Bearer) | Edita um serviço existente (`200`, `400`, `401`, `404`) |
| `DELETE` | `/api/servicos/:id` | Protegida (Bearer) | Exclui um serviço (`204`, `401`, `404`) |

---

## Como Rodar Localmente

### 1. Clonar o repositório
```bash
git clone [https://github.com/felipe1632/barber-hub.git](https://github.com/felipe1632/barber-hub.git)
cd barber-hub