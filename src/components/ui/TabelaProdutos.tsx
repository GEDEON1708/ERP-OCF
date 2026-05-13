"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, AlertTriangle } from "lucide-react";
import type { Produto } from "@/types/erp";
import BuscaInput from "@/components/ui/BuscaInput";

export default function TabelaProdutos({ produtos }: { produtos: Produto[] }) {
  const [busca, setBusca] = useState("");
  const [apenasAlerta, setApenasAlerta] = useState(false);

  const emAlerta = produtos.filter((p) => p.ativo && p.estoque_atual <= p.estoque_minimo);

  const filtrados = produtos.filter((p) => {
    if (apenasAlerta && !(p.estoque_atual <= p.estoque_minimo && p.ativo)) return false;
    const t = busca.toLowerCase();
    return (
      p.nome.toLowerCase().includes(t) ||
      (p.codigo ?? "").toLowerCase().includes(t) ||
      (p.categorias_produto?.nome ?? "").toLowerCase().includes(t) ||
      (p.fornecedores?.nome ?? "").toLowerCase().includes(t)
    );
  });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3 flex-wrap">
          <BuscaInput
            placeholder="Buscar por nome, código, categoria ou fornecedor..."
            onBusca={setBusca}
          />
          {emAlerta.length > 0 && (
            <button
              type="button"
              onClick={() => setApenasAlerta((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                apenasAlerta
                  ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                  : "bg-white text-yellow-700 border-yellow-200 hover:bg-yellow-50"
              }`}
            >
              <AlertTriangle size={14} />
              {emAlerta.length} em alerta
              {apenasAlerta && " · clique para limpar"}
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Lista de Produtos{busca ? ` — ${filtrados.length} resultado${filtrados.length !== 1 ? "s" : ""}` : ""}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Código</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Nome</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Categoria</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Fornecedor</th>
                <th className="text-right px-5 py-3 text-gray-500 font-medium">Estoque</th>
                <th className="text-right px-5 py-3 text-gray-500 font-medium">Preço Venda</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center text-gray-400">
                    <Package size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca ? "Nenhum produto encontrado" : "Nenhum produto cadastrado"}</p>
                    {!busca && (
                      <Link href="/estoque/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Cadastrar primeiro produto
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((p) => {
                  const baixoEstoque = p.estoque_atual <= p.estoque_minimo;
                  return (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 text-gray-500">{p.codigo ?? "—"}</td>
                      <td className="px-5 py-3 font-medium text-gray-900">{p.nome}</td>
                      <td className="px-5 py-3 text-gray-600">{p.categorias_produto?.nome ?? "—"}</td>
                      <td className="px-5 py-3 text-gray-600">{p.fornecedores?.nome ?? "—"}</td>
                      <td className={`px-5 py-3 text-right font-medium ${baixoEstoque ? "text-yellow-600" : "text-gray-900"}`}>
                        {p.estoque_atual} {p.unidade}
                        {baixoEstoque && <AlertTriangle size={12} className="inline ml-1 text-yellow-500" />}
                      </td>
                      <td className="px-5 py-3 text-right text-gray-900">
                        {p.preco_venda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${p.ativo ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {p.ativo ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Link href={`/estoque/${p.id}`} className="text-xs text-blue-600 hover:underline">
                          Ver
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
