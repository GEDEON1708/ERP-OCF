import { Plus, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { getProdutos } from "@/lib/queries/produtos";
import TabelaProdutos from "@/components/ui/TabelaProdutos";

export default async function EstoquePage() {
  const produtos = await getProdutos();
  const emAlerta = produtos.filter((p) => p.estoque_atual <= p.estoque_minimo && p.ativo);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estoque / Produtos</h1>
          <p className="text-sm text-gray-500 mt-1">
            {produtos.length} produto{produtos.length !== 1 ? "s" : ""} cadastrado{produtos.length !== 1 ? "s" : ""}
            {emAlerta.length > 0 && (
              <span className="ml-2 inline-flex items-center gap-1 text-yellow-600">
                <AlertTriangle size={12} />
                {emAlerta.length} em alerta
              </span>
            )}
          </p>
        </div>
        <Link
          href="/estoque/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Produto
        </Link>
      </div>

      <TabelaProdutos produtos={produtos} />
    </div>
  );
}
