"use client";

import { useTransition, useState, useEffect } from "react";
import { Save, Loader2, Wand2 } from "lucide-react";
import Link from "next/link";

interface Opcao {
  value: string;
  label: string;
}

interface NovoProdutoFormProps {
  categorias: Opcao[];
  fornecedores: Opcao[];
  action: (formData: FormData) => Promise<void>;
}

/**
 * Gera o código do produto a partir do nome.
 * Regra: para cada palavra, remove vogais (a,e,i,o,u,y) e pega as 4 primeiras consoantes em maiúsculas.
 * Ex: "Fralda MamyPoko" → "FRLD MMPK"
 */
function gerarCodigo(nome: string): string {
  const vogais = /[aeiouyAEIOUY]/g;
  return nome
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((palavra) => {
      const consoantes = palavra.replace(vogais, "").toUpperCase();
      return consoantes.slice(0, 4).padEnd(
        Math.min(4, consoantes.length || palavra.slice(0, 4).toUpperCase().length),
        palavra.slice(0, 4).toUpperCase()
      );
    })
    // Se a palavra não tinha consoantes suficientes, usa as primeiras 4 letras da palavra
    .map((cod, i) => {
      if (cod.length === 0) {
        return nome.trim().split(/\s+/)[i]?.slice(0, 4).toUpperCase() ?? "";
      }
      return cod;
    })
    .join(" ");
}

export default function NovoProdutoForm({
  categorias,
  fornecedores,
  action,
}: NovoProdutoFormProps) {
  const [pending, startTransition] = useTransition();
  const [nome, setNome] = useState("");
  const [codigo, setCodigo] = useState("");
  const [autoGerado, setAutoGerado] = useState(true);

  // Auto-gera o código sempre que o nome mudar e o campo estiver no modo automático
  useEffect(() => {
    if (autoGerado && nome.trim()) {
      setCodigo(gerarCodigo(nome));
    } else if (autoGerado && !nome.trim()) {
      setCodigo("");
    }
  }, [nome, autoGerado]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await action(formData);
    });
  }

  const inputCls =
    "w-full px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400";
  const selectCls =
    "w-full px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Nome — controla geração de código */}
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
            placeholder="Ex: Fralda MamyPoko"
            className={inputCls}
          />
        </div>

        {/* Código — auto-gerado, mas editável */}
        <div>
          <label htmlFor="codigo" className="block text-sm font-medium text-gray-700 mb-1">
            Código
            <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-blue-500">
              <Wand2 size={11} />
              {autoGerado ? "Gerado automaticamente" : "Editado manualmente"}
            </span>
          </label>
          <div className="relative">
            <input
              id="codigo"
              name="codigo"
              value={codigo}
              onChange={(e) => {
                setAutoGerado(false);
                setCodigo(e.target.value);
              }}
              placeholder="FRLD MMPK"
              className={`${inputCls} pr-24`}
            />
            {!autoGerado && (
              <button
                type="button"
                onClick={() => {
                  setAutoGerado(true);
                  if (nome.trim()) setCodigo(gerarCodigo(nome));
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-blue-600 hover:text-blue-800 px-2 py-0.5 rounded hover:bg-blue-50"
              >
                Regerar
              </button>
            )}
          </div>
          <p className="mt-1 text-xs text-gray-400">
            Gerado removendo vogais de cada palavra. Você pode editar livremente.
          </p>
        </div>

        {/* Unidade */}
        <div>
          <label htmlFor="unidade" className="block text-sm font-medium text-gray-700 mb-1">Unidade</label>
          <input id="unidade" name="unidade" defaultValue="un" placeholder="un, kg, cx, L..." className={inputCls} />
        </div>

        {/* Categoria */}
        <div>
          <label htmlFor="categoria_id" className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
          {categorias.length === 0 ? (
            <div className="flex items-center gap-2 px-3 py-2 border border-yellow-200 bg-yellow-50 rounded-lg text-sm text-yellow-700">
              Nenhuma categoria criada ainda.{" "}
              <Link href="#" className="underline text-blue-600">Criar categoria</Link>
            </div>
          ) : (
            <select id="categoria_id" name="categoria_id" className={selectCls}>
              <option value="">Selecione uma categoria...</option>
              {categorias.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          )}
        </div>

        {/* Fornecedor */}
        <div>
          <label htmlFor="fornecedor_id" className="block text-sm font-medium text-gray-700 mb-1">Fornecedor</label>
          {fornecedores.length === 0 ? (
            <div className="flex items-center gap-2 px-3 py-2 border border-yellow-200 bg-yellow-50 rounded-lg text-sm text-yellow-700">
              Nenhum fornecedor criado ainda.{" "}
              <Link href="/fornecedores/novo" className="underline text-blue-600">Cadastrar fornecedor</Link>
            </div>
          ) : (
            <select id="fornecedor_id" name="fornecedor_id" className={selectCls}>
              <option value="">Selecione um fornecedor...</option>
              {fornecedores.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          )}
        </div>

        {/* Preço Custo */}
        <div>
          <label htmlFor="preco_custo" className="block text-sm font-medium text-gray-700 mb-1">Preço de Custo (R$)</label>
          <input id="preco_custo" name="preco_custo" type="number" step="0.01" min="0" defaultValue="0" className={inputCls} />
        </div>

        {/* Preço Venda */}
        <div>
          <label htmlFor="preco_venda" className="block text-sm font-medium text-gray-700 mb-1">
            Preço de Venda (R$) <span className="text-red-500">*</span>
          </label>
          <input id="preco_venda" name="preco_venda" type="number" step="0.01" min="0" required defaultValue="0" className={inputCls} />
        </div>

        {/* Estoque Atual */}
        <div>
          <label htmlFor="estoque_atual" className="block text-sm font-medium text-gray-700 mb-1">Estoque Atual</label>
          <input id="estoque_atual" name="estoque_atual" type="number" min="0" defaultValue="0" className={inputCls} />
        </div>

        {/* Estoque Mínimo */}
        <div>
          <label htmlFor="estoque_minimo" className="block text-sm font-medium text-gray-700 mb-1">Estoque Mínimo</label>
          <input id="estoque_minimo" name="estoque_minimo" type="number" min="0" defaultValue="0" className={inputCls} />
          <p className="mt-1 text-xs text-gray-400">Alerta é disparado quando o estoque cair abaixo deste valor.</p>
        </div>

        {/* Descrição */}
        <div className="sm:col-span-2">
          <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            rows={3}
            placeholder="Descrição opcional do produto..."
            className={`${inputCls} resize-none`}
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={pending}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {pending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {pending ? "Salvando..." : "Cadastrar Produto"}
        </button>
      </div>
    </form>
  );
}
