import { ArrowLeft, Package, AlertTriangle, Edit } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProdutoById } from "@/lib/queries/produtos";
import { getFornecedores } from "@/lib/queries/fornecedores";
import { createClient } from "@/lib/supabase/server";
import { atualizarProduto } from "@/lib/actions/erp";
import EditarProdutoForm from "./EditarProdutoForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProdutoDetalhe({ params }: Props) {
  const { id } = await params;

  const [produto, fornecedores, supabase] = await Promise.all([
    getProdutoById(id),
    getFornecedores(),
    createClient(),
  ]);

  if (!produto) notFound();

  const { data: categorias } = await supabase
    .from("categorias_produto")
    .select("*")
    .order("nome");

  const baixoEstoque = produto.estoque_atual <= produto.estoque_minimo;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/estoque"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">{produto.nome}</h1>
            {baixoEstoque && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                <AlertTriangle size={11} />
                Estoque baixo
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            {produto.codigo ? `Código: ${produto.codigo}` : "Sem código"} ·{" "}
            {produto.ativo ? "Ativo" : "Inativo"}
          </p>
        </div>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Estoque Atual</p>
          <p className={`text-2xl font-bold ${baixoEstoque ? "text-yellow-600" : "text-gray-900"}`}>
            {produto.estoque_atual} <span className="text-sm font-normal text-gray-400">{produto.unidade}</span>
          </p>
          {baixoEstoque && <p className="text-xs text-yellow-600 mt-1">Mínimo: {produto.estoque_minimo}</p>}
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Preço de Custo</p>
          <p className="text-2xl font-bold text-gray-900">
            {produto.preco_custo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Preço de Venda</p>
          <p className="text-2xl font-bold text-green-600">
            {produto.preco_venda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Margem</p>
          <p className="text-2xl font-bold text-blue-600">
            {produto.preco_custo > 0
              ? `${(((produto.preco_venda - produto.preco_custo) / produto.preco_custo) * 100).toFixed(1)}%`
              : "—"}
          </p>
        </div>
      </div>

      {/* Info extras */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Categoria</p>
          <p className="text-sm font-medium text-gray-900">{produto.categorias_produto?.nome ?? "—"}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Fornecedor</p>
          {produto.fornecedores ? (
            <Link
              href={`/fornecedores`}
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              {produto.fornecedores.nome}
            </Link>
          ) : (
            <p className="text-sm font-medium text-gray-400">—</p>
          )}
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 mb-1">Descrição</p>
          <p className="text-sm text-gray-700">{produto.descricao ?? "—"}</p>
        </div>
      </div>

      {/* Formulário de edição */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Edit size={16} className="text-gray-500" />
          <h2 className="font-semibold text-gray-800">Editar Produto</h2>
        </div>
        <EditarProdutoForm
          produto={produto}
          categorias={(categorias ?? []).map((c: { id: string; nome: string }) => ({
            value: c.id,
            label: c.nome,
          }))}
          fornecedores={fornecedores.map((f) => ({ value: f.id, label: f.nome }))}
          action={atualizarProduto.bind(null, id)}
        />
      </div>
    </div>
  );
}
