import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import EntityForm from "@/components/ui/EntityForm";
import { criarCliente } from "@/lib/actions/erp";

const campos = [
  { name: "nome", label: "Nome completo", required: true, placeholder: "Nome do cliente" },
  { name: "tipo", label: "Tipo", type: "select" as const, required: true, defaultValue: "pessoa_fisica", options: [
    { value: "pessoa_fisica", label: "Pessoa Física" },
    { value: "pessoa_juridica", label: "Pessoa Jurídica" },
  ]},
  { name: "cpf_cnpj", label: "CPF / CNPJ", placeholder: "000.000.000-00" },
  { name: "email", label: "E-mail", type: "email" as const, placeholder: "email@exemplo.com" },
  { name: "telefone", label: "Telefone", type: "tel" as const, placeholder: "(00) 00000-0000" },
  { name: "endereco", label: "Endereço", placeholder: "Rua, número" },
  { name: "cidade", label: "Cidade", placeholder: "Cidade" },
  { name: "estado", label: "Estado", placeholder: "UF" },
  { name: "cep", label: "CEP", placeholder: "00000-000" },
  { name: "observacoes", label: "Observações", type: "textarea" as const, placeholder: "Informações adicionais" },
];

export default function NovoClientePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/clientes"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Novo Cliente</h1>
          <p className="text-sm text-gray-500 mt-0.5">Preencha os dados do cliente</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <EntityForm fields={campos} action={criarCliente} submitLabel="Cadastrar Cliente" />
      </div>
    </div>
  );
}
