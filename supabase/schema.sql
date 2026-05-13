-- ============================================================
-- ERP OCF - Schema Supabase
-- Execute este script no SQL Editor do Supabase
-- ============================================================

-- Extensões
create extension if not exists "uuid-ossp";

-- ============================================================
-- USUÁRIOS / PERMISSÕES
-- ============================================================
create table if not exists public.perfis (
  id uuid references auth.users on delete cascade primary key,
  nome text not null,
  email text not null,
  cargo text,
  papel text not null default 'operador' check (papel in ('admin', 'gerente', 'operador')),
  -- CPF armazenado criptografado (AES-256-GCM) — nunca em texto claro
  cpf text,
  -- sexo declarado no cadastro
  sexo text check (sexo in ('masculino', 'feminino', 'outro', 'nao_informar')),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- ============================================================
-- CLIENTES
-- ============================================================
create table if not exists public.clientes (
  id uuid primary key default uuid_generate_v4(),
  nome text not null,
  email text,
  telefone text,
  cpf_cnpj text,
  tipo text not null default 'pessoa_fisica' check (tipo in ('pessoa_fisica', 'pessoa_juridica')),
  endereco text,
  cidade text,
  estado text,
  cep text,
  ativo boolean not null default true,
  observacoes text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- ============================================================
-- FORNECEDORES
-- ============================================================
create table if not exists public.fornecedores (
  id uuid primary key default uuid_generate_v4(),
  nome text not null,
  email text,
  telefone text,
  cnpj text,
  contato text,
  endereco text,
  cidade text,
  estado text,
  cep text,
  ativo boolean not null default true,
  observacoes text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- ============================================================
-- ESTOQUE / PRODUTOS
-- ============================================================
create table if not exists public.categorias_produto (
  id uuid primary key default uuid_generate_v4(),
  nome text not null,
  descricao text
);

create table if not exists public.produtos (
  id uuid primary key default uuid_generate_v4(),
  codigo text unique,
  nome text not null,
  descricao text,
  categoria_id uuid references public.categorias_produto(id),
  fornecedor_id uuid references public.fornecedores(id),
  preco_custo numeric(12,2) not null default 0,
  preco_venda numeric(12,2) not null default 0,
  estoque_atual integer not null default 0,
  estoque_minimo integer not null default 0,
  unidade text not null default 'un',
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.movimentacoes_estoque (
  id uuid primary key default uuid_generate_v4(),
  produto_id uuid references public.produtos(id) not null,
  tipo text not null check (tipo in ('entrada', 'saida', 'ajuste')),
  quantidade integer not null,
  motivo text,
  referencia_id uuid,
  criado_por uuid references public.perfis(id),
  criado_em timestamptz not null default now()
);

-- ============================================================
-- VENDAS / PEDIDOS
-- ============================================================
create table if not exists public.pedidos (
  id uuid primary key default uuid_generate_v4(),
  numero serial unique,
  cliente_id uuid references public.clientes(id),
  status text not null default 'rascunho' check (status in ('rascunho','confirmado','em_producao','enviado','entregue','cancelado')),
  data_pedido date not null default current_date,
  data_entrega date,
  subtotal numeric(12,2) not null default 0,
  desconto numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  observacoes text,
  criado_por uuid references public.perfis(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.itens_pedido (
  id uuid primary key default uuid_generate_v4(),
  pedido_id uuid references public.pedidos(id) on delete cascade not null,
  produto_id uuid references public.produtos(id) not null,
  quantidade integer not null,
  preco_unitario numeric(12,2) not null,
  desconto numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null
);

-- ============================================================
-- FINANCEIRO
-- ============================================================
create table if not exists public.contas (
  id uuid primary key default uuid_generate_v4(),
  nome text not null,
  tipo text not null check (tipo in ('corrente','poupanca','caixa','cartao')),
  saldo_inicial numeric(12,2) not null default 0,
  saldo_atual numeric(12,2) not null default 0,
  ativo boolean not null default true
);

create table if not exists public.lancamentos (
  id uuid primary key default uuid_generate_v4(),
  tipo text not null check (tipo in ('receita','despesa')),
  descricao text not null,
  valor numeric(12,2) not null,
  data_vencimento date not null,
  data_pagamento date,
  status text not null default 'pendente' check (status in ('pendente','pago','cancelado')),
  conta_id uuid references public.contas(id),
  categoria text,
  pedido_id uuid references public.pedidos(id),
  cliente_id uuid references public.clientes(id),
  fornecedor_id uuid references public.fornecedores(id),
  observacoes text,
  criado_por uuid references public.perfis(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- ============================================================
-- RLS - Row Level Security (básico)
-- ============================================================
alter table public.perfis enable row level security;
alter table public.clientes enable row level security;
alter table public.fornecedores enable row level security;
alter table public.categorias_produto enable row level security;
alter table public.produtos enable row level security;
alter table public.movimentacoes_estoque enable row level security;
alter table public.pedidos enable row level security;
alter table public.itens_pedido enable row level security;
alter table public.contas enable row level security;
alter table public.lancamentos enable row level security;

-- Política: usuários autenticados podem ler/escrever
create policy "Autenticados podem ler" on public.clientes for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.clientes for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.clientes for update using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.fornecedores for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.fornecedores for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.fornecedores for update using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.produtos for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.produtos for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.produtos for update using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.pedidos for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.pedidos for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.pedidos for update using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.lancamentos for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.lancamentos for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.lancamentos for update using (auth.role() = 'authenticated');

-- Políticas para tabelas anteriormente sem RLS
create policy "Autenticados podem ler" on public.categorias_produto for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.categorias_produto for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.categorias_produto for update using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.movimentacoes_estoque for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.movimentacoes_estoque for insert with check (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.itens_pedido for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.itens_pedido for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.itens_pedido for update using (auth.role() = 'authenticated');
create policy "Autenticados podem deletar" on public.itens_pedido for delete using (auth.role() = 'authenticated');

create policy "Autenticados podem ler" on public.contas for select using (auth.role() = 'authenticated');
create policy "Autenticados podem inserir" on public.contas for insert with check (auth.role() = 'authenticated');
create policy "Autenticados podem atualizar" on public.contas for update using (auth.role() = 'authenticated');

-- Política para perfis: cada usuário lê/atualiza o próprio perfil; admins lêem todos
create policy "Usuário lê próprio perfil" on public.perfis for select using (auth.uid() = id);
create policy "Usuário atualiza próprio perfil" on public.perfis for update using (auth.uid() = id);
create policy "Admin lê todos os perfis" on public.perfis for select using (
  exists (select 1 from public.perfis where id = auth.uid() and papel = 'admin')
);

-- ============================================================
-- TRIGGER: cria perfil automaticamente ao registrar usuário
-- ============================================================
-- Função chamada após INSERT em auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, nome, email, cargo, cpf, sexo, papel, ativo)
  values (
    new.id,
    -- Nome: vem dos metadados ou usa prefixo do e-mail como fallback
    coalesce(
      nullif(trim(new.raw_user_meta_data->>'nome'), ''),
      split_part(new.email, '@', 1)
    ),
    new.email,
    -- Cargo declarado no cadastro
    nullif(trim(coalesce(new.raw_user_meta_data->>'cargo', '')), ''),
    -- CPF já vem criptografado da aplicação (AES-256-GCM)
    nullif(trim(coalesce(new.raw_user_meta_data->>'cpf', '')), ''),
    -- Sexo validado via check constraint
    case
      when new.raw_user_meta_data->>'sexo' in ('masculino','feminino','outro','nao_informar')
      then new.raw_user_meta_data->>'sexo'
      else null
    end,
    -- Papel: nunca aceitar valor arbitrário do cliente — fixar 'operador' por padrão
    -- Apenas o trigger interno ou admin podem definir papéis superiores
    'operador',
    true
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Trigger dispara após cada novo usuário no Auth
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
