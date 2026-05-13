"use client";

import { useState } from "react";
import Link from "next/link";
import { Truck } from "lucide-react";
import type { Fornecedor } from "@/types/erp";
import BuscaInput from "@/components/ui/BuscaInput";

export default function TabelaFornecedores({ fornecedores }: { fornecedores: Fornecedor[] }) {
  const [busca, setBusca] = useState("");

  const filtrados = fornecedores.filter((f) => {
    const t = busca.toLowerCase();
    return (
      f.nome.toLowerCase().includes(t) ||
      (f.cnpj ?? "").includes(t) ||
      (f.email ?? "").toLowerCase().includes(t) ||
      (f.contato ?? "").toLowerCase().includes(t) ||
      (f.cidade ?? "").toLowerCase().includes(t)
    );
  });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3">
          <BuscaInput
            placeholder="Buscar por nome, CNPJ ou e-mail..."
            onBusca={setBusca}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Lista de Fornecedores{busca ? ` — ${filtrados.length} resultado${filtrados.length !== 1 ? "s" : ""}` : ""}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Nome</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">CNPJ</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Contato</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">E-mail</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Cidade</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center text-gray-400">
                    <Truck size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca ? "Nenhum fornecedor encontrado" : "Nenhum fornecedor cadastrado"}</p>
                    {!busca && (
                      <Link href="/fornecedores/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Cadastrar primeiro fornecedor
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((f) => (
                  <tr key={f.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-900">{f.nome}</td>
                    <td className="px-5 py-3 text-gray-600">{f.cnpj ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{f.contato ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{f.email ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{f.cidade ?? "—"}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${f.ativo ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {f.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link href={`/fornecedores/${f.id}`} className="text-xs text-blue-600 hover:underline">
                        Ver
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
