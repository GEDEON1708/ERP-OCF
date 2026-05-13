import { Plus, Shield } from "lucide-react";
import Link from "next/link";
import { getPerfis, verificarPermissao } from "@/lib/queries/perfis";
import { redirect } from "next/navigation";
import TabelaUsuarios from "@/components/ui/TabelaUsuarios";

export default async function UsuariosPage() {
  // Apenas admins e gerentes podem acessar esta página
  const temAcesso = await verificarPermissao(["admin", "gerente"]);
  if (!temAcesso) redirect("/");

  const perfis = await getPerfis();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Usuários & Permissões</h1>
          <p className="text-sm text-gray-500 mt-1">
            {perfis.length} usuário{perfis.length !== 1 ? "s" : ""} cadastrado{perfis.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/usuarios/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Usuário
        </Link>
      </div>

      {/* Permissões resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { papel: "Admin",    desc: "Acesso total ao sistema",            color: "bg-red-100 text-red-600 border-red-200" },
          { papel: "Gerente",  desc: "Acesso a relatórios e aprovações",   color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
          { papel: "Operador", desc: "Acesso operacional básico",          color: "bg-green-100 text-green-700 border-green-200" },
        ].map(({ papel, desc, color }) => (
          <div key={papel} className={`rounded-xl border p-4 flex items-start gap-3 ${color}`}>
            <Shield size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-sm">{papel}</p>
              <p className="text-xs mt-0.5 opacity-80">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filtros + Tabela */}
      <TabelaUsuarios perfis={perfis} />
    </div>
  );
}
