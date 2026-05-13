"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, ShoppingCart, Loader2 } from "lucide-react";
import { criarPedido, type ItemPedidoInput } from "@/lib/actions/erp";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";

interface ClienteOpt { id: string; nome: string }
interface ProdutoOpt { id: string; nome: string; preco_venda: number; unidade: string }

interface ItemForm extends ItemPedidoInput {
  _key: number;
  nome_produto: string;
  unidade: string;
}

let _key = 0;

export default function NovoPedidoPage() {
  const [pending, startTransition] = useTransition();
  const [erro, setErro] = useState<string | null>(null);

  const [clientes, setClientes] = useState<ClienteOpt[]>([]);
  const [produtos, setProdutos] = useState<ProdutoOpt[]>([]);

  const [clienteId, setClienteId] = useState("");
  const [status, setStatus] = useState("rascunho");
  const [dataPedido, setDataPedido] = useState(new Date().toISOString().slice(0, 10));
  const [dataEntrega, setDataEntrega] = useState("");
  const [desconto, setDesconto] = useState(0);
  const [observacoes, setObservacoes] = useState("");
  const [itens, setItens] = useState<ItemForm[]>([]);

  useEffect(() => {
    const supabase = createClient();
    Promise.all([
      supabase.from("clientes").select("id, nome").eq("ativo", true).order("nome"),
      supabase.from("produtos").select("id, nome, preco_venda, unidade").eq("ativo", true).order("nome"),
    ]).then(([c, p]) => {
      setClientes(c.data ?? []);
      setProdutos(p.data ?? []);
    });
  }, []);

  function adicionarItem() {
    setItens((prev) => [
      ...prev,
      {
        _key: ++_key,
        produto_id: "",
        quantidade: 1,
        preco_unitario: 0,
        desconto: 0,
        nome_produto: "",
        unidade: "un",
      },
    ]);
  }

  function removerItem(key: number) {
    setItens((prev) => prev.filter((i) => i._key !== key));
  }

  function atualizarItem(key: number, campo: string, valor: string | number) {
    setItens((prev) =>
      prev.map((i) => {
        if (i._key !== key) return i;
        if (campo === "produto_id") {
          const prod = produtos.find((p) => p.id === String(valor));
          return {
            ...i,
            produto_id: String(valor),
            preco_unitario: prod?.preco_venda ?? 0,
            nome_produto: prod?.nome ?? "",
            unidade: prod?.unidade ?? "un",
          };
        }
        return { ...i, [campo]: campo === "quantidade" || campo === "preco_unitario" || campo === "desconto" ? Number(valor) : valor };
      })
    );
  }

  const subtotal = itens.reduce((acc, i) => acc + i.quantidade * i.preco_unitario - i.desconto, 0);
  const total = subtotal - desconto;
  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    startTransition(async () => {
      const result = await criarPedido({
        cliente_id: clienteId || undefined,
        status,
        data_pedido: dataPedido,
        data_entrega: dataEntrega || undefined,
        desconto,
        observacoes: observacoes || undefined,
        itens: itens.map(({ produto_id, quantidade, preco_unitario, desconto: d }) => ({
          produto_id,
          quantidade,
          preco_unitario,
          desconto: d,
        })),
      });
      if (result?.erro) {
        setErro(result.erro);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/pedidos"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Novo Pedido</h1>
          <p className="text-sm text-gray-500 mt-0.5">Preencha os dados do pedido</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Dados do pedido */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-800 mb-5">Dados do Pedido</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
              <select
                value={clienteId}
                onChange={(e) => setClienteId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">— Sem cliente —</option>
                {clientes.map((c) => (
                  <option key={c.id} value={c.id}>{c.nome}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="rascunho">Rascunho</option>
                <option value="confirmado">Confirmado</option>
                <option value="em_producao">Em Produção</option>
                <option value="enviado">Enviado</option>
                <option value="entregue">Entregue</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data do Pedido <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                required
                value={dataPedido}
                onChange={(e) => setDataPedido(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data de Entrega</label>
              <input
                type="date"
                value={dataEntrega}
                onChange={(e) => setDataEntrega(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Desconto Geral (R$)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={desconto}
                onChange={(e) => setDesconto(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
              <textarea
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                rows={2}
                placeholder="Informações adicionais sobre o pedido..."
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Itens */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-800">Itens do Pedido</h2>
            <button
              type="button"
              onClick={adicionarItem}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              <Plus size={16} />
              Adicionar Item
            </button>
          </div>

          {itens.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <ShoppingCart size={36} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Nenhum item adicionado</p>
              <button
                type="button"
                onClick={adicionarItem}
                className="mt-2 text-xs text-blue-600 hover:underline"
              >
                Adicionar primeiro item
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {itens.map((item) => (
                <div key={item._key} className="grid grid-cols-12 gap-3 items-end p-3 bg-gray-50 rounded-lg">
                  <div className="col-span-12 sm:col-span-4">
                    <label className="block text-xs text-gray-500 mb-1">Produto</label>
                    <select
                      value={item.produto_id}
                      onChange={(e) => atualizarItem(item._key, "produto_id", e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Selecionar...</option>
                      {produtos.map((p) => (
                        <option key={p.id} value={p.id}>{p.nome}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-4 sm:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1">Qtde</label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantidade}
                      onChange={(e) => atualizarItem(item._key, "quantidade", e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="col-span-4 sm:col-span-3">
                    <label className="block text-xs text-gray-500 mb-1">Preço Unit. (R$)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.preco_unitario}
                      onChange={(e) => atualizarItem(item._key, "preco_unitario", e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="col-span-4 sm:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1">Desc. Item (R$)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.desconto}
                      onChange={(e) => atualizarItem(item._key, "desconto", e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="col-span-12 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removerItem(item._key)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {item.produto_id && (
                    <div className="col-span-12 text-xs text-gray-500 -mt-1 px-1">
                      Subtotal:{" "}
                      <span className="font-medium text-gray-700">
                        {fmt(item.quantidade * item.preco_unitario - item.desconto)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Totais */}
          {itens.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-1 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Desconto geral</span>
                <span>- {fmt(desconto)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Erro */}
        {erro && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{erro}</p>
        )}

        {/* Ações */}
        <div className="flex justify-end gap-3">
          <Link
            href="/pedidos"
            className="px-4 py-2.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={pending}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {pending ? <Loader2 size={16} className="animate-spin" /> : <ShoppingCart size={16} />}
            Criar Pedido
          </button>
        </div>
      </form>
    </div>
  );
}
