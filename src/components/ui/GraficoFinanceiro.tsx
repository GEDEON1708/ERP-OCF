"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface Props {
  dados: { mes: string; receitas: number; despesas: number }[];
}

function formatMes(mes: string) {
  const [ano, m] = mes.split("-");
  const nomes = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
  return `${nomes[parseInt(m) - 1]}/${ano.slice(2)}`;
}

export default function GraficoFinanceiro({ dados }: Props) {
  if (dados.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
        Nenhum dado financeiro ainda
      </div>
    );
  }

  const dataFormatada = dados.map((d) => ({
    ...d,
    mes: formatMes(d.mes),
  }));

  const fmt = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={dataFormatada} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorReceitas" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorDespesas" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(v) => fmt(v)} tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={70} />
        <Tooltip
          formatter={(value, name) => [
            fmt(typeof value === "number" ? value : 0),
            name === "receitas" ? "Receitas" : "Despesas",
          ]}
          contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
        />
        <Area type="monotone" dataKey="receitas" stroke="#22c55e" strokeWidth={2} fill="url(#colorReceitas)" />
        <Area type="monotone" dataKey="despesas" stroke="#ef4444" strokeWidth={2} fill="url(#colorDespesas)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
