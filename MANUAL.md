# MANUAL DO USUÁRIO — ERP OCF
### Sistema de Gestão Empresarial | Versão 1.0

---

## 1. O QUE É O ERP OCF?

O **ERP OCF** (Enterprise Resource Planning — OCF) é um sistema de gestão empresarial desenvolvido sob medida para a organização OCF. Sua finalidade é centralizar e integrar as principais operações do negócio em uma única plataforma digital segura, acessível via navegador web, sem necessidade de instalação local.

O sistema reúne em um só lugar o controle de **clientes, fornecedores, estoque, pedidos, financeiro e usuários**, oferecendo uma visão gerencial em tempo real por meio de um **Dashboard** com indicadores e gráficos atualizados automaticamente.

> **Público-alvo:** Equipes internas da OCF com perfis de acesso diferenciados (Administrador, Gerente e Operador).

---

## 2. O QUE O SISTEMA FAZ

### 2.1 Dashboard — Painel de Controle
- Exibe a **receita do mês** consolidada a partir dos lançamentos financeiros pagos.
- Mostra o **total de pedidos ativos** (recentes, não cancelados).
- Apresenta o **número de clientes** cadastrados no sistema.
- Exibe o **total de produtos em estoque**, com alerta visual quando há itens abaixo do estoque mínimo.
- Gráfico de **receitas × despesas dos últimos 6 meses**.
- Lista dos **pedidos mais recentes** com status visual colorido.
- Alerta automático de **produtos com estoque crítico** (abaixo do mínimo definido).

---

### 2.2 Clientes
- Cadastro completo de clientes **Pessoa Física** e **Pessoa Jurídica**.
- Campos: nome, e-mail, telefone, CPF/CNPJ, endereço completo (logradouro, cidade, estado, CEP) e observações.
- Listagem com busca e filtro.
- Edição e atualização de dados a qualquer momento.
- Ativação e desativação de clientes (exclusão lógica — os dados são preservados).

---

### 2.3 Fornecedores
- Cadastro de fornecedores com CNPJ, nome do contato, telefone, e-mail e endereço completo.
- Vinculação automática de fornecedores aos produtos do estoque.
- Listagem com busca, edição e desativação.

---

### 2.4 Estoque — Gestão de Produtos
- Cadastro de produtos com: código interno, nome, descrição, categoria, fornecedor, preço de custo, preço de venda, unidade de medida e quantidades.
- Definição de **estoque mínimo** com alerta automático no Dashboard quando atingido.
- Rastreamento de **movimentações de estoque**: entradas, saídas e ajustes manuais, com motivo e referência registrados.
- Vinculação de produto a categoria e fornecedor.
- Ativação e desativação de produtos.

---

### 2.5 Pedidos — Ciclo de Venda
- Criação de pedidos associados a clientes cadastrados.
- Adição de múltiplos itens por pedido (produto, quantidade, preço unitário, desconto por item).
- Cálculo automático de subtotal, desconto global e total.
- **Fluxo de status completo** com rastreio visual:

| Status | Descrição |
|---|---|
| `Rascunho` | Pedido criado, ainda não confirmado |
| `Confirmado` | Pedido aprovado para produção/separação |
| `Em Produção` | Pedido em preparo ou fabricação |
| `Enviado` | Pedido despachado para entrega |
| `Entregue` | Entrega confirmada ao cliente |
| `Cancelado` | Pedido cancelado |

- Registro de data do pedido e data prevista de entrega.
- Campo de observações por pedido.

---

### 2.6 Financeiro — Controle de Caixa
- Lançamentos de **receitas** e **despesas** com descrição, valor, vencimento e data de pagamento.
- Status de lançamento: `Pendente`, `Pago` ou `Cancelado`.
- Vinculação de lançamento a: conta bancária, pedido, cliente ou fornecedor (rastreabilidade completa).
- Categorização por tipo (conta corrente, poupança, caixa, cartão).
- Relatório mensal de **receitas × despesas** e saldo do período.
- Gráfico dos **últimos 6 meses** de movimentação financeira.

---

### 2.7 Usuários — Gestão de Acessos
- Cadastro de usuários internos com nome completo, cargo, e-mail e CPF.
- **Três perfis de acesso (papéis):**

| Papel | Permissões |
|---|---|
| `Administrador` | Acesso total, incluindo gestão de usuários |
| `Gerente` | Acesso operacional completo (sem gestão de usuários) |
| `Operador` | Acesso às operações do dia a dia |

- Ativação e desativação de usuários.
- Cada ação registra automaticamente o usuário responsável (`criado_por`).

---

### 2.8 Autenticação
- Tela de **login** com e-mail e senha.
- Fluxo de **esqueci minha senha** com envio de e-mail de redefinição.
- Tela de **redefinição de senha** com confirmação.
- Cadastro de novos usuários com confirmação de e-mail obrigatória antes do primeiro acesso.

---

## 3. O QUE O SISTEMA **NÃO** FAZ (nesta versão)

É igualmente importante ter clareza sobre o escopo atual do sistema:

- ❌ **Não emite NF-e, NFS-e ou documentos fiscais** — não substitui um sistema de faturamento fiscal.
- ❌ **Não possui integração com meios de pagamento** (cartão, PIX, boleto) — os lançamentos são registrados manualmente.
- ❌ **Não realiza cálculo de impostos** (ICMS, ISS, PIS/COFINS, etc.).
- ❌ **Não possui módulo de RH ou folha de pagamento**.
- ❌ **Não possui módulo de contabilidade** — é complementar a um sistema contábil.
- ❌ **Não possui app mobile** — funciona exclusivamente via navegador web.
- ❌ **Não possui integração com marketplaces ou e-commerce** (Mercado Livre, Shopee, etc.) nesta versão.
- ❌ **Não exporta relatórios em PDF ou Excel** nativamente nesta versão.
- ❌ **Não possui módulo de logística** (rastreamento de fretes/transportadoras).
- ❌ **Não possui chat ou sistema de mensagens interno**.

---

## 4. SEGURANÇA DO SISTEMA

A segurança foi uma preocupação central durante todo o desenvolvimento do ERP OCF. As seguintes camadas de proteção estão implementadas:

### 4.1 Autenticação e Sessão
- Autenticação gerenciada pelo **Supabase Auth**, plataforma enterprise com padrões de segurança reconhecidos mundialmente.
- Senhas armazenadas com **hash bcrypt** — nunca em texto puro no banco de dados.
- **Confirmação de e-mail obrigatória** para ativação de conta.
- Sessões gerenciadas via cookies `HttpOnly` e `SameSite`, impedindo acesso por JavaScript malicioso (proteção contra XSS).
- Fluxo de **redefinição de senha** via token de uso único enviado por e-mail.

### 4.2 Criptografia de Dados Sensíveis
- O **CPF dos usuários** é criptografado com **AES-256-GCM** antes de ser armazenado no banco de dados — nunca gravado em texto claro.
- O algoritmo GCM (Galois/Counter Mode) inclui **autenticação integrada**: qualquer adulteração nos dados criptografados é detectada automaticamente.
- A chave de criptografia é armazenada exclusivamente em **variável de ambiente do servidor** (`CPF_ENCRYPTION_KEY`), nunca exposta ao cliente ou ao repositório de código.

### 4.3 Validação e Proteção de Dados
- **Toda validação crítica ocorre no servidor** (Next.js Server Actions) — as validações do lado cliente são apenas de usabilidade e nunca são a única barreira de segurança.
- Validação de CPF usando o **algoritmo oficial da Receita Federal** (dois dígitos verificadores).
- Validação de senha com critérios de complexidade obrigatórios.
- Validação de e-mail com expressão regular rigorosa.
- Proteção contra nomes inválidos (exige nome e sobrenome).

### 4.4 Controle de Acesso ao Banco de Dados (RLS)
- Todas as tabelas do banco de dados possuem **Row Level Security (RLS)** habilitada no Supabase.
- Políticas de acesso garantem que **apenas usuários autenticados** conseguem ler, inserir ou atualizar dados.
- Nenhum dado é acessível publicamente sem autenticação válida.

### 4.5 Boas Práticas de Código
- Todo processamento de dados sensíveis ocorre exclusivamente em **Server Components e Server Actions** (código que roda apenas no servidor), nunca exposto ao navegador do usuário.
- O módulo de criptografia (`crypto.ts`) é marcado explicitamente como **exclusivo do servidor**, impedindo importação acidental em componentes cliente.
- O código segue os princípios do **OWASP Top 10** para prevenção de vulnerabilidades web mais comuns.
- Variáveis de ambiente sensíveis nunca são prefixadas com `NEXT_PUBLIC_`, garantindo que não sejam enviadas ao navegador.

---

## 5. REQUISITOS PARA USO

| Item | Requisito |
|---|---|
| Navegador | Google Chrome, Firefox, Edge ou Safari (versões recentes) |
| Conexão | Acesso à internet (o sistema é 100% web) |
| Credenciais | E-mail e senha fornecidos pelo Administrador do sistema |
| Resolução | Recomendada: 1280×720 ou superior |

---

## 6. COMO ACESSAR O SISTEMA

1. Abra o navegador e acesse o endereço fornecido pelo Administrador.
2. Informe seu **e-mail** e **senha** cadastrados.
3. Clique em **Entrar**.
4. Caso seja o primeiro acesso, verifique sua caixa de entrada e confirme o e-mail de ativação antes de tentar logar.
5. Caso esqueça a senha, clique em **"Esqueci minha senha"** na tela de login e siga as instruções enviadas por e-mail.

---

## 7. NAVEGAÇÃO BÁSICA

- O menu lateral esquerdo (**Sidebar**) dá acesso a todos os módulos do sistema.
- O cabeçalho superior (**Header**) exibe o nome do usuário logado e opções de perfil.
- Cada módulo possui uma **tela de listagem** (com busca) e telas de **cadastro/edição**.
- Botões de ação (Novo, Editar, Salvar) são autoexplicativos e seguem padrão visual consistente.
- Dados em vermelho indicam alertas (ex: estoque crítico, despesas em atraso).

---

## 8. DESENVOLVEDOR

O **ERP OCF** foi idealizado, projetado e desenvolvido por:

> **Gedeon**
> Desenvolvedor Full Stack — OCF
> Tecnologias utilizadas: Next.js 16, React 19, TypeScript, Supabase (PostgreSQL), TailwindCSS, Recharts

**Stack tecnológica completa:**
- **Frontend:** Next.js 16.2 com App Router, React 19, TailwindCSS
- **Backend:** Next.js Server Actions (processamento server-side seguro)
- **Banco de Dados:** PostgreSQL gerenciado via Supabase
- **Autenticação:** Supabase Auth (bcrypt + JWT)
- **Criptografia:** AES-256-GCM (Node.js Crypto nativo)
- **Gráficos:** Recharts
- **Ícones:** Lucide React
- **Datas:** date-fns com localização pt-BR

---

## 9. SUPORTE E CONTATO

Para dúvidas, sugestões ou reportar problemas, entre em contato com o Administrador do sistema ou com o desenvolvedor responsável pela manutenção da plataforma.

---

*ERP OCF — Sistema de Gestão Empresarial | Todos os direitos reservados © 2026 — OCF*
