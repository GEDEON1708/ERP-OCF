import { createClient } from "@/lib/supabase/server";
import type { Lancamento } from "@/types/erp";
import { startOfMonth, endOfMonth, formatISO } from "date-fns";

export async function getLancamentos(): Promise<Lancamento[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("lancamentos")
    .select("*, contas(id, nome), clientes(id, nome), fornecedores(id, nome)")
    .order("data_vencimento", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getResumoFinanceiroMes(): Promise<{
  receitas: number;
  despesas: number;
  saldo: number;
}> {
  const supabase = await createClient();
  const inicio = formatISO(startOfMonth(new Date()), { representation: "date" });
  const fim = formatISO(endOfMonth(new Date()), { representation: "date" });

  const { data, error } = await supabase
    .from("lancamentos")
    .select("tipo, valor")
    .eq("status", "pago")
    .gte("data_pagamento", inicio)
    .lte("data_pagamento", fim);

  if (error) return { receitas: 0, despesas: 0, saldo: 0 };

  let receitas = 0;
  let despesas = 0;
  for (const l of data ?? []) {
    if (l.tipo === "receita") receitas += Number(l.valor);
    else despesas += Number(l.valor);
  }

  return { receitas, despesas, saldo: receitas - despesas };
}

export async function getResumoFinanceiro6Meses(): Promise<
  { mes: string; receitas: number; despesas: number }[]
> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("lancamentos")
    .select("tipo, valor, data_pagamento")
    .eq("status", "pago")
    .not("data_pagamento", "is", null)
    .order("data_pagamento");

  if (error) return [];

  const map = new Map<string, { receitas: number; despesas: number }>();
  for (const l of data ?? []) {
    const mes = l.data_pagamento!.slice(0, 7); // "YYYY-MM"
    if (!map.has(mes)) map.set(mes, { receitas: 0, despesas: 0 });
    const entry = map.get(mes)!;
    if (l.tipo === "receita") entry.receitas += Number(l.valor);
    else entry.despesas += Number(l.valor);
  }

  return Array.from(map.entries())
    .slice(-6)
    .map(([mes, vals]) => ({ mes, ...vals }));
}
