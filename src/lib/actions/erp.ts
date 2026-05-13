"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPerfilAtual } from "@/lib/queries/perfis";

// ────────────────────────────────────────────────────────────
// Clientes
// ────────────────────────────────────────────────────────────
export async function criarCliente(formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim() || null,
    telefone: String(formData.get("telefone") ?? "").trim() || null,
    cpf_cnpj: String(formData.get("cpf_cnpj") ?? "").trim() || null,
    tipo: String(formData.get("tipo") ?? "pessoa_fisica"),
    endereco: String(formData.get("endereco") ?? "").trim() || null,
    cidade: String(formData.get("cidade") ?? "").trim() || null,
    estado: String(formData.get("estado") ?? "").trim() || null,
    cep: String(formData.get("cep") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
  };
  const { error } = await supabase.from("clientes").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function atualizarCliente(id: string, formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim() || null,
    telefone: String(formData.get("telefone") ?? "").trim() || null,
    cpf_cnpj: String(formData.get("cpf_cnpj") ?? "").trim() || null,
    tipo: String(formData.get("tipo") ?? "pessoa_fisica"),
    endereco: String(formData.get("endereco") ?? "").trim() || null,
    cidade: String(formData.get("cidade") ?? "").trim() || null,
    estado: String(formData.get("estado") ?? "").trim() || null,
    cep: String(formData.get("cep") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
    atualizado_em: new Date().toISOString(),
  };
  const { error } = await supabase
    .from("clientes")
    .update(payload)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/clientes");
  redirect("/clientes");
}

// ────────────────────────────────────────────────────────────
// Fornecedores
// ────────────────────────────────────────────────────────────
export async function criarFornecedor(formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim() || null,
    telefone: String(formData.get("telefone") ?? "").trim() || null,
    cnpj: String(formData.get("cnpj") ?? "").trim() || null,
    contato: String(formData.get("contato") ?? "").trim() || null,
    endereco: String(formData.get("endereco") ?? "").trim() || null,
    cidade: String(formData.get("cidade") ?? "").trim() || null,
    estado: String(formData.get("estado") ?? "").trim() || null,
    cep: String(formData.get("cep") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
  };
  const { error } = await supabase.from("fornecedores").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/fornecedores");
  redirect("/fornecedores");
}

export async function atualizarFornecedor(id: string, formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim() || null,
    telefone: String(formData.get("telefone") ?? "").trim() || null,
    cnpj: String(formData.get("cnpj") ?? "").trim() || null,
    contato: String(formData.get("contato") ?? "").trim() || null,
    endereco: String(formData.get("endereco") ?? "").trim() || null,
    cidade: String(formData.get("cidade") ?? "").trim() || null,
    estado: String(formData.get("estado") ?? "").trim() || null,
    cep: String(formData.get("cep") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
    atualizado_em: new Date().toISOString(),
  };
  const { error } = await supabase
    .from("fornecedores")
    .update(payload)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/fornecedores");
  redirect("/fornecedores");
}

// ────────────────────────────────────────────────────────────
// Produtos / Estoque
// ────────────────────────────────────────────────────────────
export async function criarProduto(formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    codigo: String(formData.get("codigo") ?? "").trim() || null,
    descricao: String(formData.get("descricao") ?? "").trim() || null,
    categoria_id: String(formData.get("categoria_id") ?? "").trim() || null,
    fornecedor_id: String(formData.get("fornecedor_id") ?? "").trim() || null,
    preco_custo: Number(formData.get("preco_custo") ?? 0),
    preco_venda: Number(formData.get("preco_venda") ?? 0),
    estoque_atual: Number(formData.get("estoque_atual") ?? 0),
    estoque_minimo: Number(formData.get("estoque_minimo") ?? 0),
    unidade: String(formData.get("unidade") ?? "un"),
  };
  const { error } = await supabase.from("produtos").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/estoque");
  redirect("/estoque");
}

export async function atualizarProduto(id: string, formData: FormData) {
  const supabase = await createClient();
  const payload = {
    nome: String(formData.get("nome") ?? "").trim(),
    codigo: String(formData.get("codigo") ?? "").trim() || null,
    descricao: String(formData.get("descricao") ?? "").trim() || null,
    categoria_id: String(formData.get("categoria_id") ?? "").trim() || null,
    fornecedor_id: String(formData.get("fornecedor_id") ?? "").trim() || null,
    preco_custo: Number(formData.get("preco_custo") ?? 0),
    preco_venda: Number(formData.get("preco_venda") ?? 0),
    estoque_atual: Number(formData.get("estoque_atual") ?? 0),
    estoque_minimo: Number(formData.get("estoque_minimo") ?? 0),
    unidade: String(formData.get("unidade") ?? "un"),
    atualizado_em: new Date().toISOString(),
  };
  const { error } = await supabase
    .from("produtos")
    .update(payload)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/estoque");
  redirect("/estoque");
}

// ────────────────────────────────────────────────────────────
// Financeiro — Lançamentos
// ────────────────────────────────────────────────────────────
export async function criarLancamento(formData: FormData) {
  const supabase = await createClient();
  const perfil = await getPerfilAtual();
  const payload = {
    tipo: String(formData.get("tipo") ?? "despesa"),
    descricao: String(formData.get("descricao") ?? "").trim(),
    valor: Number(formData.get("valor") ?? 0),
    data_vencimento: String(formData.get("data_vencimento") ?? ""),
    data_pagamento: String(formData.get("data_pagamento") ?? "").trim() || null,
    status: String(formData.get("status") ?? "pendente"),
    conta_id: String(formData.get("conta_id") ?? "").trim() || null,
    categoria: String(formData.get("categoria") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
    criado_por: perfil?.id ?? null,
  };
  const { error } = await supabase.from("lancamentos").insert(payload);
  if (error) throw new Error(error.message);
  revalidatePath("/financeiro");
  redirect("/financeiro");
}

export async function atualizarLancamento(id: string, formData: FormData) {
  const supabase = await createClient();
  const payload = {
    tipo: String(formData.get("tipo") ?? "despesa"),
    descricao: String(formData.get("descricao") ?? "").trim(),
    valor: Number(formData.get("valor") ?? 0),
    data_vencimento: String(formData.get("data_vencimento") ?? ""),
    data_pagamento: String(formData.get("data_pagamento") ?? "").trim() || null,
    status: String(formData.get("status") ?? "pendente"),
    conta_id: String(formData.get("conta_id") ?? "").trim() || null,
    categoria: String(formData.get("categoria") ?? "").trim() || null,
    observacoes: String(formData.get("observacoes") ?? "").trim() || null,
    atualizado_em: new Date().toISOString(),
  };
  const { error } = await supabase
    .from("lancamentos")
    .update(payload)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/financeiro");
  redirect("/financeiro");
}

// ────────────────────────────────────────────────────────────
// Pedidos
// ────────────────────────────────────────────────────────────

export interface ItemPedidoInput {
  produto_id: string;
  quantidade: number;
  preco_unitario: number;
  desconto: number;
}

export interface CriarPedidoInput {
  cliente_id?: string;
  status: string;
  data_pedido: string;
  data_entrega?: string;
  desconto: number;
  observacoes?: string;
  itens: ItemPedidoInput[];
}

export async function criarPedido(input: CriarPedidoInput): Promise<{ erro?: string }> {
  const supabase = await createClient();
  const perfil = await getPerfilAtual();

  const itens = input.itens.filter((i) => i.produto_id && i.quantidade > 0);
  if (itens.length === 0) {
    return { erro: "Adicione pelo menos um item ao pedido." };
  }

  const subtotal = itens.reduce(
    (acc, i) => acc + i.quantidade * i.preco_unitario - i.desconto,
    0
  );
  const total = subtotal - (input.desconto ?? 0);

  const { data: pedido, error: errPedido } = await supabase
    .from("pedidos")
    .insert({
      cliente_id: input.cliente_id || null,
      status: input.status,
      data_pedido: input.data_pedido,
      data_entrega: input.data_entrega || null,
      subtotal,
      desconto: input.desconto ?? 0,
      total,
      observacoes: input.observacoes || null,
      criado_por: perfil?.id ?? null,
    })
    .select("id")
    .single();

  if (errPedido || !pedido) {
    return { erro: errPedido?.message ?? "Erro ao criar pedido." };
  }

  const linhas = itens.map((i) => ({
    pedido_id: pedido.id,
    produto_id: i.produto_id,
    quantidade: i.quantidade,
    preco_unitario: i.preco_unitario,
    desconto: i.desconto,
    subtotal: i.quantidade * i.preco_unitario - i.desconto,
  }));

  const { error: errItens } = await supabase.from("itens_pedido").insert(linhas);
  if (errItens) {
    return { erro: errItens.message };
  }

  revalidatePath("/pedidos");
  redirect("/pedidos");
}

// ────────────────────────────────────────────────────────────
// Usuários — alteração de papel (somente admin/gerente)
// ────────────────────────────────────────────────────────────

export async function atualizarPapelUsuario(
  id: string,
  papel: "admin" | "gerente" | "operador"
): Promise<{ erro?: string }> {
  const perfil = await getPerfilAtual();
  if (!perfil || !["admin", "gerente"].includes(perfil.papel)) {
    return { erro: "Sem permissão." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("perfis")
    .update({ papel, atualizado_em: new Date().toISOString() })
    .eq("id", id);

  if (error) return { erro: error.message };
  revalidatePath("/usuarios");
  return {};
}

export async function ativarDesativarUsuario(
  id: string,
  ativo: boolean
): Promise<{ erro?: string }> {
  const perfil = await getPerfilAtual();
  if (!perfil || !["admin", "gerente"].includes(perfil.papel)) {
    return { erro: "Sem permissão." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("perfis")
    .update({ ativo, atualizado_em: new Date().toISOString() })
    .eq("id", id);

  if (error) return { erro: error.message };
  revalidatePath("/usuarios");
  return {};
}
