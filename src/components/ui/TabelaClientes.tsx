"use client";

import { useState } from "react";
import Link from "next/link";
import { Users } from "lucide-react";
import type { Cliente } from "@/types/erp";
import BuscaInput from "@/components/ui/BuscaInput";

export default function TabelaClientes({ clientes }: { clientes: Cliente[] }) {
  const [busca, setBusca] = useState("");

  const filtrados = clientes.filter((c) => {
    const t = busca.toLowerCase();
    return (
      c.nome.toLowerCase().includes(t) ||
      (c.email ?? "").toLowerCase().includes(t) ||
      (c.cpf_cnpj ?? "").includes(t) ||
      (c.cidade ?? "").toLowerCase().includes(t)
    );
  });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3">
          <BuscaInput
            placeholder="Buscar por nome, CPF/CNPJ ou e-mail..."
            onBusca={setBusca}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Lista de Clientes{busca ? ` — ${filtrados.length} resultado${filtrados.length !== 1 ? "s" : ""}` : ""}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Nome</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">CPF/CNPJ</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">E-mail</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Telefone</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Cidade</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center text-gray-400">
                    <Users size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca ? "Nenhum cliente encontrado" : "Nenhum cliente cadastrado"}</p>
                    {!busca && (
                      <Link href="/clientes/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Cadastrar primeiro cliente
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-900">{c.nome}</td>
                    <td className="px-5 py-3 text-gray-600">{c.cpf_cnpj ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{c.email ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{c.telefone ?? "—"}</td>
                    <td className="px-5 py-3 text-gray-600">{c.cidade ?? "—"}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${c.ativo ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {c.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link href={`/clientes/${c.id}`} className="text-xs text-blue-600 hover:underline">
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
