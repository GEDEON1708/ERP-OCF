import { Plus } from "lucide-react";
import Link from "next/link";
import { getFornecedores } from "@/lib/queries/fornecedores";
import TabelaFornecedores from "@/components/ui/TabelaFornecedores";

export default async function FornecedoresPage() {
  const fornecedores = await getFornecedores();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fornecedores</h1>
          <p className="text-sm text-gray-500 mt-1">
            {fornecedores.length} fornecedor{fornecedores.length !== 1 ? "es" : ""} cadastrado{fornecedores.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/fornecedores/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Fornecedor
        </Link>
      </div>

      <TabelaFornecedores fornecedores={fornecedores} />
    </div>
  );
}
