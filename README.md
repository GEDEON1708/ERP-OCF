<div align="center">

<img src="public/ocf-logo.png" alt="OCF Logo" width="80" />

# ERP OCF

**Sistema de Gestão Empresarial desenvolvido para a OCF**

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

</div>

---

## Visão Geral

O **ERP OCF** é um sistema de gestão empresarial completo, construído com foco em desempenho, segurança e usabilidade. Centraliza em uma única plataforma o controle de clientes, fornecedores, estoque, pedidos, lançamentos financeiros e usuários — tudo com autenticação segura e controle de acesso por perfil.

## Módulos

| Módulo | Descrição |
|---|---|
| 🏠 **Dashboard** | Visão geral com métricas, gráficos financeiros e alertas em tempo real |
| 👥 **Clientes** | Cadastro completo com CPF criptografado (AES-256-GCM), endereço e contato |
| 📦 **Estoque** | Gestão de produtos com código automático, categoria, fornecedor e alerta de estoque mínimo |
| 🛒 **Pedidos** | Registro e acompanhamento de pedidos com status e vínculo ao cliente |
| 💰 **Financeiro** | Lançamentos de receitas e despesas com gráfico mensal e saldo consolidado |
| 🏭 **Fornecedores** | Cadastro de fornecedores com CNPJ, contato e histórico |
| 👤 **Usuários** | Gerenciamento de contas com perfis: `admin`, `gerente` e `operador` |
| 🔒 **Autenticação** | Login, recuperação e redefinição de senha via Supabase Auth |

## Stack Tecnológica

- **[Next.js 16](https://nextjs.org)** — App Router + Server Actions + Turbopack
- **[React 19](https://react.dev)** — Server Components, `useTransition`, Suspense
- **[TypeScript](https://www.typescriptlang.org)** — tipagem estrita em todo o projeto
- **[Supabase](https://supabase.com)** — PostgreSQL + Auth + Row Level Security (RLS)
- **[TailwindCSS v4](https://tailwindcss.com)** — estilização utilitária com variáveis CSS
- **[Lucide React](https://lucide.dev)** — ícones consistentes e acessíveis
- **[Vercel](https://vercel.com)** — deploy com Edge Network e CI/CD automático

## Segurança

- **RLS ativado** em todas as tabelas do banco de dados
- **CPF criptografado** com AES-256-GCM antes de ser persistido
- **JWT + httpOnly cookies** para gerenciamento de sessão
- **Headers de segurança** configurados: CSP, HSTS, X-Frame-Options, X-Content-Type-Options
- **Validação server-side** em todas as Server Actions — nenhum dado não sanitizado chega ao banco

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<seu-projeto>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
CPF_ENCRYPTION_KEY=<chave-hex-64-chars>
```

> A `CPF_ENCRYPTION_KEY` deve ter exatamente **64 caracteres hexadecimais** (256 bits). Gere com: `openssl rand -hex 32`

## Rodando Localmente

```bash
# Clone o repositório
git clone https://github.com/GEDEON1708/ERP-OCF.git
cd ERP-OCF

# Instale as dependências
npm install

# Configure o .env.local (veja acima)

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:3000**

## Estrutura do Projeto

```
src/
├── app/                  # Rotas (App Router)
│   ├── clientes/
│   ├── estoque/
│   ├── financeiro/
│   ├── fornecedores/
│   ├── pedidos/
│   └── usuarios/
├── components/
│   ├── layout/           # Header, Sidebar
│   └── ui/               # Tabelas, formulários, gráficos
├── lib/
│   ├── actions/          # Server Actions
│   ├── queries/          # Consultas Supabase
│   └── utils/            # Criptografia, validadores
└── types/                # Tipos TypeScript globais
```

---

<div align="center">

Desenvolvido por **Gedeon** &nbsp;·&nbsp; OCF &nbsp;·&nbsp; 2026

</div>
