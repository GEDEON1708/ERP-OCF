import { redirect } from "next/navigation";
import { verificarPermissao } from "@/lib/queries/perfis";

/**
 * Novos usuários se cadastram via /cadastro (fluxo de e-mail do Supabase Auth).
 * Esta rota redireciona admins/gerentes diretamente para essa página.
 * Para alterar papéis de usuários existentes, acesse /usuarios/{id}.
 */
export default async function NovoUsuarioPage() {
  const temAcesso = await verificarPermissao(["admin", "gerente"]);
  if (!temAcesso) redirect("/");

  redirect("/cadastro");
}
