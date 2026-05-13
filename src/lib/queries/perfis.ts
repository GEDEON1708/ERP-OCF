import { createClient } from "@/lib/supabase/server";
import type { Perfil, Papel } from "@/types/erp";

export async function getPerfis(): Promise<Perfil[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("perfis")
    .select("*")
    .order("nome");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getPerfilAtual(): Promise<Perfil | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("perfis")
    .select("*")
    .eq("id", user.id)
    .single();
  if (error) return null;
  return data;
}

export async function verificarPermissao(
  papeis: Papel[]
): Promise<boolean> {
  const perfil = await getPerfilAtual();
  if (!perfil) return false;
  return papeis.includes(perfil.papel);
}
