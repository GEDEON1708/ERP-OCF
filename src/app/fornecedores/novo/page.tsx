import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import EntityForm from "@/components/ui/EntityForm";
import { criarFornecedor } from "@/lib/actions/erp";

const campos = [
  { name: "nome", label: "Razão Social / Nome", required: true, placeholder: "Nome do fornecedor" },
  { name: "cnpj", label: "CNPJ", placeholder: "00.000.000/0000-00" },
  { name: "contato", label: "Nome do Contato", placeholder: "Responsável" },
  { name: "email", label: "E-mail", type: "email" as const, placeholder: "email@empresa.com" },
  { name: "telefone", label: "Telefone", type: "tel" as const, placeholder: "(00) 00000-0000" },
  { name: "endereco", label: "Endereço", placeholder: "Rua, número" },
  { name: "cidade", label: "Cidade", placeholder: "Cidade" },
  { name: "estado", label: "Estado", placeholder: "UF" },
  { name: "cep", label: "CEP", placeholder: "00000-000" },
  { name: "observacoes", label: "Observações", type: "textarea" as const, placeholder: "Informações adicionais" },
];

export default function NovoFornecedorPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/fornecedores"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Novo Fornecedor</h1>
          <p className="text-sm text-gray-500 mt-0.5">Preencha os dados do fornecedor</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <EntityForm fields={campos} action={criarFornecedor} submitLabel="Cadastrar Fornecedor" />
      </div>
    </div>
  );
}
