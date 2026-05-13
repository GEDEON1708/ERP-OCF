import { Plus } from "lucide-react";
import Link from "next/link";
import { getClientes } from "@/lib/queries/clientes";
import TabelaClientes from "@/components/ui/TabelaClientes";

export default async function ClientesPage() {
  const clientes = await getClientes();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="text-sm text-gray-500 mt-1">
            {clientes.length} cliente{clientes.length !== 1 ? "s" : ""} cadastrado{clientes.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/clientes/novo"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Novo Cliente
        </Link>
      </div>

      <TabelaClientes clientes={clientes} />
    </div>
  );
}
