import { Plus, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import Link from "next/link";
import { getLancamentos, getResumoFinanceiroMes } from "@/lib/queries/financeiro";
import TabelaLancamentos from "@/components/ui/TabelaLancamentos";

export default async function FinanceiroPage() {
  const [lancamentos, resumo] = await Promise.all([
    getLancamentos(),
    getResumoFinanceiroMes(),
  ]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>
          <p className="text-sm text-gray-500 mt-1">Controle suas receitas e despesas</p>
        </div>
        <Link
          href="/financeiro/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Lancamento
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-green-100 text-green-600"><TrendingUp size={22} /></div>
          <div>
            <p className="text-sm text-gray-500">Receitas</p>
            <p className="text-2xl font-bold text-green-600">{fmt(resumo.receitas)}</p>
            <p className="text-xs text-gray-400">Este mes</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-red-100 text-red-600"><TrendingDown size={22} /></div>
          <div>
            <p className="text-sm text-gray-500">Despesas</p>
            <p className="text-2xl font-bold text-red-600">{fmt(resumo.despesas)}</p>
            <p className="text-xs text-gray-400">Este mes</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Wallet size={22} /></div>
          <div>
            <p className="text-sm text-gray-500">Saldo</p>
            <p className={`text-2xl font-bold ${resumo.saldo >= 0 ? "text-blue-600" : "text-red-600"}`}>{fmt(resumo.saldo)}</p>
            <p className="text-xs text-gray-400">Receitas - Despesas</p>
          </div>
        </div>
      </div>

      <TabelaLancamentos lancamentos={lancamentos} />
    </div>
  );
}
