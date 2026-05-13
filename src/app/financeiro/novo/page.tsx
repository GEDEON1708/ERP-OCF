import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import EntityForm from "@/components/ui/EntityForm";
import { criarLancamento } from "@/lib/actions/erp";
import { createClient } from "@/lib/supabase/server";

export default async function NovoLancamentoPage() {
  const supabase = await createClient();
  const { data: contas } = await supabase
    .from("contas")
    .select("*")
    .eq("ativo", true)
    .order("nome");

  const campos = [
    {
      name: "tipo",
      label: "Tipo",
      type: "select" as const,
      required: true,
      options: [
        { value: "receita", label: "Receita" },
        { value: "despesa", label: "Despesa" },
      ],
    },
    { name: "descricao", label: "Descrição", required: true, placeholder: "Descrição do lançamento" },
    { name: "valor", label: "Valor (R$)", type: "number" as const, step: "0.01", required: true, defaultValue: 0 },
    {
      name: "status",
      label: "Status",
      type: "select" as const,
      defaultValue: "pendente",
      options: [
        { value: "pendente", label: "Pendente" },
        { value: "pago", label: "Pago" },
        { value: "cancelado", label: "Cancelado" },
      ],
    },
    { name: "data_vencimento", label: "Data de Vencimento", type: "date" as const, required: true },
    { name: "data_pagamento", label: "Data de Pagamento", type: "date" as const },
    {
      name: "conta_id",
      label: "Conta",
      type: "select" as const,
      options: (contas ?? []).map((c: { id: string; nome: string }) => ({ value: c.id, label: c.nome })),
    },
    { name: "categoria", label: "Categoria", placeholder: "Ex: Aluguel, Vendas..." },
    { name: "observacoes", label: "Observações", type: "textarea" as const, placeholder: "Informações adicionais" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/financeiro"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Novo Lançamento</h1>
          <p className="text-sm text-gray-500 mt-0.5">Registre uma receita ou despesa</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <EntityForm fields={campos} action={criarLancamento} submitLabel="Salvar Lançamento" />
      </div>
    </div>
  );
}
