import { createClient } from "@/lib/supabase/server";
import type { Cliente } from "@/types/erp";

export async function getClientes(): Promise<Cliente[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clientes")
    .select("*")
    .order("nome");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getClienteById(id: string): Promise<Cliente | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clientes")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function countClientes(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("clientes")
    .select("*", { count: "exact", head: true })
    .eq("ativo", true);
  if (error) return 0;
  return count ?? 0;
}
