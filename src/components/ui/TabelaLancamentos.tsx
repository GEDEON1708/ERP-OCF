"use client";

import { useState } from "react";
import Link from "next/link";
import { DollarSign } from "lucide-react";
import type { Lancamento } from "@/types/erp";
import BuscaInput from "@/components/ui/BuscaInput";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const statusConfig: Record<string, { label: string; color: string }> = {
  pendente:  { label: "Pendente",  color: "bg-yellow-100 text-yellow-700" },
  pago:      { label: "Pago",      color: "bg-green-100 text-green-700" },
  cancelado: { label: "Cancelado", color: "bg-red-100 text-red-700" },
};

export default function TabelaLancamentos({ lancamentos }: { lancamentos: Lancamento[] }) {
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");

  const filtrados = lancamentos.filter((l) => {
    const t = busca.toLowerCase();
    const matchBusca =
      l.descricao.toLowerCase().includes(t) ||
      (l.categoria ?? "").toLowerCase().includes(t) ||
      (l.clientes?.nome ?? "").toLowerCase().includes(t) ||
      (l.fornecedores?.nome ?? "").toLowerCase().includes(t);
    const matchTipo = !filtroTipo || l.tipo === filtroTipo;
    const matchStatus = !filtroStatus || l.status === filtroStatus;
    return matchBusca && matchTipo && matchStatus;
  });

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3 flex-wrap">
          <BuscaInput placeholder="Buscar lançamento..." onBusca={setBusca} />
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            aria-label="Filtrar por tipo"
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os tipos</option>
            <option value="receita">Receita</option>
            <option value="despesa">Despesa</option>
          </select>
          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
            aria-label="Filtrar por status"
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os status</option>
            <option value="pendente">Pendente</option>
            <option value="pago">Pago</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Lançamentos{(busca || filtroTipo || filtroStatus) ? ` — ${filtrados.length} resultado${filtrados.length !== 1 ? "s" : ""}` : ""}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Descrição</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Categoria</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Vencimento</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Conta</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Tipo</th>
                <th className="text-right px-5 py-3 text-gray-500 font-medium">Valor</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center text-gray-400">
                    <DollarSign size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca || filtroTipo || filtroStatus ? "Nenhum lançamento encontrado" : "Nenhum lançamento registrado"}</p>
                    {!busca && !filtroTipo && !filtroStatus && (
                      <Link href="/financeiro/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Criar primeiro lançamento
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((l) => {
                  const st = statusConfig[l.status] ?? { label: l.status, color: "bg-gray-100 text-gray-600" };
                  return (
                    <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-medium text-gray-900">{l.descricao}</td>
                      <td className="px-5 py-3 text-gray-600">{l.categoria ?? "—"}</td>
                      <td className="px-5 py-3 text-gray-600">
                        {format(new Date(l.data_vencimento + "T00:00:00"), "dd/MM/yyyy", { locale: ptBR })}
                      </td>
                      <td className="px-5 py-3 text-gray-600">{l.contas?.nome ?? "—"}</td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${l.tipo === "receita" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                          {l.tipo === "receita" ? "Receita" : "Despesa"}
                        </span>
                      </td>
                      <td className={`px-5 py-3 text-right font-medium ${l.tipo === "receita" ? "text-green-600" : "text-red-600"}`}>
                        {l.tipo === "despesa" ? "- " : ""}{fmt(l.valor)}
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${st.color}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Link href={`/financeiro/${l.id}`} className="text-xs text-blue-600 hover:underline">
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
