import { createClient } from "@/lib/supabase/server";
import type { Fornecedor } from "@/types/erp";

export async function getFornecedores(): Promise<Fornecedor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fornecedores")
    .select("*")
    .order("nome");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getFornecedorById(id: string): Promise<Fornecedor | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fornecedores")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}
