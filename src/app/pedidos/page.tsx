import { Plus } from "lucide-react";
import Link from "next/link";
import { getPedidos, countPedidosByStatus } from "@/lib/queries/pedidos";
import TabelaPedidos from "@/components/ui/TabelaPedidos";

const statusConfig: Record<string, { label: string; color: string }> = {
  rascunho:    { label: "Rascunho",     color: "bg-gray-100 text-gray-600" },
  confirmado:  { label: "Confirmado",   color: "bg-blue-100 text-blue-700" },
  em_producao: { label: "Em Produção",  color: "bg-yellow-100 text-yellow-700" },
  enviado:     { label: "Enviado",      color: "bg-purple-100 text-purple-700" },
  entregue:    { label: "Entregue",     color: "bg-green-100 text-green-700" },
  cancelado:   { label: "Cancelado",    color: "bg-red-100 text-red-700" },
};

export default async function PedidosPage() {
  const [pedidos, counts] = await Promise.all([
    getPedidos(),
    countPedidosByStatus(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pedidos / Vendas</h1>
          <p className="text-sm text-gray-500 mt-1">
            {pedidos.length} pedido{pedidos.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/pedidos/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Pedido
        </Link>
      </div>

      {/* Status rápidos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Object.entries(statusConfig).map(([key, { label, color }]) => (
          <div key={key} className="bg-white rounded-lg border border-gray-200 p-3 text-center">
            <span className={`inline-block text-xs font-medium px-2 py-1 rounded-full ${color}`}>
              {label}
            </span>
            <p className="text-lg font-bold text-gray-900 mt-1">{counts[key] ?? 0}</p>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <TabelaPedidos pedidos={pedidos} />
    </div>
  );
}
