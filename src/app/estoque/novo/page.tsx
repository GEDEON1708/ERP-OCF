import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { criarProduto } from "@/lib/actions/erp";
import { getFornecedores } from "@/lib/queries/fornecedores";
import { createClient } from "@/lib/supabase/server";
import NovoProdutoForm from "./NovoProdutoForm";

export default async function NovoProdutoPage() {
  const [fornecedores, supabase] = await Promise.all([
    getFornecedores(),
    createClient(),
  ]);

  const { data: categorias } = await supabase
    .from("categorias_produto")
    .select("*")
    .order("nome");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/estoque"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Novo Produto</h1>
          <p className="text-sm text-gray-500 mt-0.5">Cadastre um produto no estoque</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <NovoProdutoForm
          categorias={(categorias ?? []).map((c: { id: string; nome: string }) => ({
            value: c.id,
            label: c.nome,
          }))}
          fornecedores={fornecedores.map((f) => ({ value: f.id, label: f.nome }))}
          action={criarProduto}
        />
      </div>
    </div>
  );
}
