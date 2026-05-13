"use client";

import { useTransition, useState, useEffect } from "react";
import { Save, Loader2, Wand2 } from "lucide-react";
import Link from "next/link";
import type { Produto } from "@/types/erp";

interface Opcao {
  value: string;
  label: string;
}

interface EditarProdutoFormProps {
  produto: Produto;
  categorias: Opcao[];
  fornecedores: Opcao[];
  action: (formData: FormData) => Promise<void>;
}

function gerarCodigo(nome: string): string {
  const vogais = /[aeiouyAEIOUY]/g;
  return nome
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((palavra) => {
      const consoantes = palavra.replace(vogais, "").toUpperCase();
      return consoantes.slice(0, 4) || palavra.slice(0, 4).toUpperCase();
    })
    .join(" ");
}

export default function EditarProdutoForm({
  produto,
  categorias,
  fornecedores,
  action,
}: EditarProdutoFormProps) {
  const [pending, startTransition] = useTransition();
  const [nome, setNome] = useState(produto.nome);
  const [codigo, setCodigo] = useState(produto.codigo ?? "");
  const [autoGerado, setAutoGerado] = useState(false);

  useEffect(() => {
    if (autoGerado && nome.trim()) setCodigo(gerarCodigo(nome));
    else if (autoGerado && !nome.trim()) setCodigo("");
  }, [nome, autoGerado]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => await action(formData));
  }

  const inputCls =
    "w-full px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400";
  const selectCls =
    "w-full px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
            Nome do Produto <span className="text-red-500">*</span>
          </label>
          <input
            id="nome"
            name="nome"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="codigo" className="block text-sm font-medium text-gray-700 mb-1">
            Código
            {autoGerado && (
              <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-blue-500">
                <Wand2 size={11} /> Auto
              </span>
            )}
          </label>
          <div className="relative">
            <input
              id="codigo"
              name="codigo"
              value={codigo}
              onChange={(e) => { setAutoGerado(false); setCodigo(e.target.value); }}
              className={`${inputCls} pr-24`}
            />
            <button
              type="button"
              onClick={() => { setAutoGerado(true); if (nome.trim()) setCodigo(gerarCodigo(nome)); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-blue-600 hover:text-blue-800 px-2 py-0.5 rounded hover:bg-blue-50"
            >
              Regerar
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="unidade" className="block text-sm font-medium text-gray-700 mb-1">Unidade</label>
          <input id="unidade" name="unidade" defaultValue={produto.unidade} className={inputCls} />
        </div>

        <div>
          <label htmlFor="categoria_id" className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
          {categorias.length === 0 ? (
            <div className="px-3 py-2 border border-yellow-200 bg-yellow-50 rounded-lg text-sm text-yellow-700">
              Nenhuma categoria cadastrada.
            </div>
          ) : (
            <select id="categoria_id" name="categoria_id" defaultValue={produto.categoria_id ?? ""} className={selectCls}>
              <option value="">Sem categoria</option>
              {categorias.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          )}
        </div>

        <div>
          <label htmlFor="fornecedor_id" className="block text-sm font-medium text-gray-700 mb-1">Fornecedor</label>
          {fornecedores.length === 0 ? (
            <div className="flex items-center gap-2 px-3 py-2 border border-yellow-200 bg-yellow-50 rounded-lg text-sm text-yellow-700">
              Nenhum fornecedor.{" "}
              <Link href="/fornecedores/novo" className="underline text-blue-600">Cadastrar</Link>
            </div>
          ) : (
            <select id="fornecedor_id" name="fornecedor_id" defaultValue={produto.fornecedor_id ?? ""} className={selectCls}>
              <option value="">Sem fornecedor</option>
              {fornecedores.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>
          )}
        </div>

        <div>
          <label htmlFor="preco_custo" className="block text-sm font-medium text-gray-700 mb-1">Preço de Custo (R$)</label>
          <input id="preco_custo" name="preco_custo" type="number" step="0.01" min="0" defaultValue={produto.preco_custo} className={inputCls} />
        </div>

        <div>
          <label htmlFor="preco_venda" className="block text-sm font-medium text-gray-700 mb-1">
            Preço de Venda (R$) <span className="text-red-500">*</span>
          </label>
          <input id="preco_venda" name="preco_venda" type="number" step="0.01" min="0" required defaultValue={produto.preco_venda} className={inputCls} />
        </div>

        <div>
          <label htmlFor="estoque_atual" className="block text-sm font-medium text-gray-700 mb-1">Estoque Atual</label>
          <input id="estoque_atual" name="estoque_atual" type="number" min="0" defaultValue={produto.estoque_atual} className={inputCls} />
        </div>

        <div>
          <label htmlFor="estoque_minimo" className="block text-sm font-medium text-gray-700 mb-1">Estoque Mínimo</label>
          <input id="estoque_minimo" name="estoque_minimo" type="number" min="0" defaultValue={produto.estoque_minimo} className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
          <textarea id="descricao" name="descricao" rows={3} defaultValue={produto.descricao ?? ""} className={`${inputCls} resize-none`} />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={pending}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {pending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {pending ? "Salvando..." : "Salvar Alterações"}
        </button>
      </div>
    </form>
  );
}
