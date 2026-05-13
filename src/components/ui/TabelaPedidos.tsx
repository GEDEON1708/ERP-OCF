"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Pedido } from "@/types/erp";
import BuscaInput from "@/components/ui/BuscaInput";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const statusConfig: Record<string, { label: string; color: string }> = {
  rascunho:    { label: "Rascunho",     color: "bg-gray-100 text-gray-600" },
  confirmado:  { label: "Confirmado",   color: "bg-blue-100 text-blue-700" },
  em_producao: { label: "Em Produção",  color: "bg-yellow-100 text-yellow-700" },
  enviado:     { label: "Enviado",      color: "bg-purple-100 text-purple-700" },
  entregue:    { label: "Entregue",     color: "bg-green-100 text-green-700" },
  cancelado:   { label: "Cancelado",    color: "bg-red-100 text-red-700" },
};

export default function TabelaPedidos({ pedidos }: { pedidos: Pedido[] }) {
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");

  const filtrados = pedidos.filter((p) => {
    const t = busca.toLowerCase();
    const matchBusca =
      String(p.numero).includes(t) ||
      (p.clientes?.nome ?? "").toLowerCase().includes(t);
    const matchStatus = !filtroStatus || p.status === filtroStatus;
    return matchBusca && matchStatus;
  });

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3">
          <BuscaInput placeholder="Buscar por número ou cliente..." onBusca={setBusca} />
          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
            aria-label="Filtrar por status"
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os status</option>
            {Object.entries(statusConfig).map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Lista de Pedidos{(busca || filtroStatus) ? ` — ${filtrados.length} resultado${filtrados.length !== 1 ? "s" : ""}` : ""}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">#</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Cliente</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Data</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Entrega</th>
                <th className="text-right px-5 py-3 text-gray-500 font-medium">Total</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center text-gray-400">
                    <ShoppingCart size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca || filtroStatus ? "Nenhum pedido encontrado" : "Nenhum pedido cadastrado"}</p>
                    {!busca && !filtroStatus && (
                      <Link href="/pedidos/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Criar primeiro pedido
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((p) => {
                  const st = statusConfig[p.status] ?? { label: p.status, color: "bg-gray-100 text-gray-600" };
                  return (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-medium text-gray-900">#{p.numero}</td>
                      <td className="px-5 py-3 text-gray-700">{p.clientes?.nome ?? "—"}</td>
                      <td className="px-5 py-3 text-gray-600">
                        {format(new Date(p.data_pedido + "T00:00:00"), "dd/MM/yyyy", { locale: ptBR })}
                      </td>
                      <td className="px-5 py-3 text-gray-600">
                        {p.data_entrega
                          ? format(new Date(p.data_entrega + "T00:00:00"), "dd/MM/yyyy", { locale: ptBR })
                          : "—"}
                      </td>
                      <td className="px-5 py-3 text-right font-medium text-gray-900">{fmt(p.total)}</td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${st.color}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Link href={`/pedidos/${p.id}`} className="text-xs text-blue-600 hover:underline">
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
