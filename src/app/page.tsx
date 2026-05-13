import StatCard from "@/components/ui/StatCard";
import GraficoFinanceiro from "@/components/ui/GraficoFinanceiro";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import { countClientes } from "@/lib/queries/clientes";
import { countProdutos, getProdutosEstoqueBaixo } from "@/lib/queries/produtos";
import { getPedidosRecentes } from "@/lib/queries/pedidos";
import { getResumoFinanceiroMes, getResumoFinanceiro6Meses } from "@/lib/queries/financeiro";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const statusConfig: Record<string, { label: string; color: string }> = {
  rascunho:    { label: "Rascunho",    color: "bg-gray-100 text-gray-600" },
  confirmado:  { label: "Confirmado",  color: "bg-blue-100 text-blue-700" },
  em_producao: { label: "Em Produção", color: "bg-yellow-100 text-yellow-700" },
  enviado:     { label: "Enviado",     color: "bg-purple-100 text-purple-700" },
  entregue:    { label: "Entregue",    color: "bg-green-100 text-green-700" },
  cancelado:   { label: "Cancelado",   color: "bg-red-100 text-red-700" },
};

export default async function DashboardPage() {
  const [totalClientes, totalProdutos, pedidosRecentes, resumo, grafico, alertasEstoque] =
    await Promise.all([
      countClientes(),
      countProdutos(),
      getPedidosRecentes(5),
      getResumoFinanceiroMes(),
      getResumoFinanceiro6Meses(),
      getProdutosEstoqueBaixo(),
    ]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Visão geral do sistema</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <StatCard
          title="Receita do Mês"
          value={fmt(resumo.receitas)}
          subtitle={resumo.receitas === 0 ? "Nenhum lançamento ainda" : "Lançamentos pagos"}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Pedidos Ativos"
          value={pedidosRecentes.length}
          subtitle="Recentes não cancelados"
          icon={ShoppingCart}
          color="blue"
        />
        <StatCard
          title="Clientes"
          value={totalClientes}
          subtitle="Cadastrados no sistema"
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Produtos em Estoque"
          value={totalProdutos}
          subtitle={alertasEstoque.length > 0 ? `${alertasEstoque.length} em alerta` : "Itens disponíveis"}
          icon={Package}
          color={alertasEstoque.length > 0 ? "yellow" : "blue"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pedidos Recentes */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-500" />
              Pedidos Recentes
            </h2>
            <Link href="/pedidos" className="text-xs text-blue-600 hover:underline">Ver todos</Link>
          </div>
          {pedidosRecentes.length === 0 ? (
            <div className="p-5 flex flex-col items-center justify-center h-32 text-gray-400">
              <ShoppingCart size={32} className="mb-2 opacity-30" />
              <p className="text-sm">Nenhum pedido encontrado</p>
              <Link href="/pedidos/novo" className="mt-2 text-xs text-blue-600 hover:underline">Criar primeiro pedido</Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {pedidosRecentes.map((p) => {
                const st = statusConfig[p.status] ?? { label: p.status, color: "bg-gray-100 text-gray-600" };
                return (
                  <li key={p.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50">
                    <div>
                      <p className="text-sm font-medium text-gray-900">#{p.numero} — {p.clientes?.nome ?? "Sem cliente"}</p>
                      <p className="text-xs text-gray-400">
                        {format(new Date(p.data_pedido + "T00:00:00"), "dd/MM/yyyy", { locale: ptBR })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${st.color}`}>
                        {st.label}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">{fmt(p.total)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Alertas de Estoque */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <AlertTriangle size={16} className="text-yellow-500" />
              Alertas de Estoque
            </h2>
            <Link href="/estoque" className="text-xs text-blue-600 hover:underline">Ver estoque</Link>
          </div>
          {alertasEstoque.length === 0 ? (
            <div className="p-5 flex flex-col items-center justify-center h-32 text-gray-400">
              <Package size={32} className="mb-2 opacity-30" />
              <p className="text-sm">Nenhum alerta de estoque</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {alertasEstoque.map((p) => (
                <li key={p.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{p.nome}</p>
                    <p className="text-xs text-gray-400">Mínimo: {p.estoque_minimo} {p.unidade}</p>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">
                    {p.estoque_atual} {p.unidade}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Gráfico Financeiro */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <DollarSign size={16} className="text-green-500" />
            Receitas vs Despesas — últimos 6 meses
          </h2>
          <Link href="/financeiro" className="text-xs text-blue-600 hover:underline">Ver financeiro</Link>
        </div>
        <div className="p-5">
          <GraficoFinanceiro dados={grafico} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-x divide-gray-100 border-t border-gray-100">
          <div className="p-5 text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Receitas</p>
            <p className="text-xl font-bold text-green-600 mt-1">{fmt(resumo.receitas)}</p>
          </div>
          <div className="p-5 text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Despesas</p>
            <p className="text-xl font-bold text-red-500 mt-1">{fmt(resumo.despesas)}</p>
          </div>
          <div className="p-5 text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Saldo</p>
            <p className={`text-xl font-bold mt-1 ${resumo.saldo >= 0 ? "text-blue-600" : "text-red-600"}`}>
              {fmt(resumo.saldo)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
