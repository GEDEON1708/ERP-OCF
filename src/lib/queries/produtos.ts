import { createClient } from "@/lib/supabase/server";
import type { Produto } from "@/types/erp";

export async function getProdutos(): Promise<Produto[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("produtos")
    .select("*, categorias_produto(id, nome), fornecedores(id, nome)")
    .order("nome");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getProdutoById(id: string): Promise<Produto | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("produtos")
    .select("*, categorias_produto(id, nome), fornecedores(id, nome)")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function countProdutos(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("produtos")
    .select("*", { count: "exact", head: true })
    .eq("ativo", true);
  if (error) return 0;
  return count ?? 0;
}

export async function getProdutosEstoqueBaixo(): Promise<Produto[]> {
  const supabase = await createClient();
  // PostgREST não suporta comparação entre colunas — buscamos ativos e filtramos em memória
  const { data, error } = await supabase
    .from("produtos")
    .select("*")
    .eq("ativo", true)
    .order("estoque_atual");
  if (error) return [];
  return (data ?? []).filter((p) => p.estoque_atual <= p.estoque_minimo);
}
