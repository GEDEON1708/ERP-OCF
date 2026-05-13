"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Settings } from "lucide-react";
import type { Perfil } from "@/types/erp";

const papelConfig: Record<string, { label: string; color: string }> = {
  admin:    { label: "Admin",    color: "bg-red-100 text-red-600" },
  gerente:  { label: "Gerente",  color: "bg-yellow-100 text-yellow-700" },
  operador: { label: "Operador", color: "bg-green-100 text-green-700" },
};

export default function TabelaUsuarios({ perfis }: { perfis: Perfil[] }) {
  const [busca, setBusca] = useState("");
  const [papel, setPapel] = useState("");

  const filtrados = perfis.filter((u) => {
    const termo = busca.toLowerCase();
    const buscaOk = !termo || u.nome.toLowerCase().includes(termo) || u.email.toLowerCase().includes(termo) || (u.cargo ?? "").toLowerCase().includes(termo);
    const papelOk = !papel || u.papel === papel;
    return buscaOk && papelOk;
  });

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar usuário por nome ou e-mail..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={papel}
            onChange={(e) => setPapel(e.target.value)}
            aria-label="Filtrar por papel"
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os papéis</option>
            <option value="admin">Admin</option>
            <option value="gerente">Gerente</option>
            <option value="operador">Operador</option>
          </select>
        </div>
        {(busca || papel) && (
          <p className="mt-2 text-xs text-gray-500">
            {filtrados.length} resultado{filtrados.length !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Lista de Usuários</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Nome</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">E-mail</th>
                <th className="text-left px-5 py-3 text-gray-500 font-medium">Cargo</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Papel</th>
                <th className="text-center px-5 py-3 text-gray-500 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center text-gray-400">
                    <Settings size={40} className="mx-auto mb-3 opacity-30" />
                    <p>{busca || papel ? "Nenhum usuário encontrado para esta busca" : "Nenhum usuário cadastrado"}</p>
                    {!busca && !papel && (
                      <Link href="/usuarios/novo" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                        Cadastrar primeiro usuário
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filtrados.map((u) => {
                  const p = papelConfig[u.papel] ?? { label: u.papel, color: "bg-gray-100 text-gray-600" };
                  return (
                    <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-medium text-gray-900">{u.nome}</td>
                      <td className="px-5 py-3 text-gray-600">{u.email}</td>
                      <td className="px-5 py-3 text-gray-600">{u.cargo ?? "—"}</td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${p.color}`}>
                          {p.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${u.ativo ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {u.ativo ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Link href={`/usuarios/${u.id}`} className="text-xs text-blue-600 hover:underline">
                          Ver
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
