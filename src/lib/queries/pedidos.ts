import { createClient } from "@/lib/supabase/server";
import type { Pedido } from "@/types/erp";

export async function getPedidos(): Promise<Pedido[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*, clientes(id, nome)")
    .order("criado_em", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getPedidoById(id: string): Promise<Pedido | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*, clientes(id, nome), itens_pedido(*, produtos(id, nome, unidade))")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function getPedidosRecentes(limit = 5): Promise<Pedido[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*, clientes(id, nome)")
    .not("status", "eq", "cancelado")
    .order("criado_em", { ascending: false })
    .limit(limit);
  if (error) return [];
  return data ?? [];
}

export async function countPedidosByStatus(): Promise<Record<string, number>> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("pedidos").select("status");
  if (error) return {};
  const counts: Record<string, number> = {};
  for (const row of data ?? []) {
    counts[row.status] = (counts[row.status] ?? 0) + 1;
  }
  return counts;
}
