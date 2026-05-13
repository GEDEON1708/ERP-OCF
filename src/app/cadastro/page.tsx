"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  User,
  Hash,
  Briefcase,
  Users,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Check,
  X,
} from "lucide-react";

import { registrarUsuario } from "@/lib/actions/auth";
import {
  formatarCPF,
  validarCPF,
  validarSenha,
  type CriterioSenha,
} from "@/lib/utils/validadores";

// ─────────────────────────────────────────────────────────────────────────────
// Sub-componentes internos
// ─────────────────────────────────────────────────────────────────────────────

function CriterioItem({ criterio }: { criterio: CriterioSenha }) {
  return (
    <li
      className={`flex items-center gap-1.5 text-xs transition-colors ${
        criterio.ok ? "text-green-400" : "text-gray-500"
      }`}
    >
      {criterio.ok ? (
        <Check size={11} className="shrink-0" />
      ) : (
        <X size={11} className="shrink-0" />
      )}
      {criterio.label}
    </li>
  );
}

interface BarraForcaProps {
  forca: number; // 0–5
}
function BarraForca({ forca }: BarraForcaProps) {
  const cor =
    forca <= 2
      ? "bg-red-500"
      : forca <= 3
        ? "bg-yellow-500"
        : forca <= 4
          ? "bg-blue-500"
          : "bg-green-500";

  const label =
    forca <= 2
      ? "Fraca"
      : forca <= 3
        ? "Média"
        : forca <= 4
          ? "Boa"
          : "Forte";

  return (
    <div className="flex items-center gap-2 mt-1.5">
      <div className="flex gap-0.5 flex-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= forca ? cor : "bg-gray-700"
            }`}
          />
        ))}
      </div>
      <span className={`text-xs ${cor.replace("bg-", "text-")}`}>{label}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tela de sucesso (após envio do formulário)
// ─────────────────────────────────────────────────────────────────────────────

function PanelSucesso({ email }: { email: string }) {
  return (
    <div className="text-center space-y-5">
      <div className="w-16 h-16 bg-green-500/15 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle2 size={32} className="text-green-400" />
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-white">
          Verifique seu e-mail!
        </h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Enviamos um link de confirmação para{" "}
          <span className="text-white font-medium">{email}</span>.
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          Clique no link recebido para ativar sua conta. O link expira em{" "}
          <span className="text-gray-300">24 horas</span>.
        </p>
      </div>

      {/* Lembrete de credenciais (nunca exibimos a senha, apenas o login) */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4 text-left space-y-2">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          Suas credenciais de acesso
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-gray-500">Usuário (login)</span>
          <span className="text-sm text-white font-mono bg-gray-900 px-2.5 py-1 rounded-lg">
            {email}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-gray-500">Senha</span>
          <span className="text-sm text-gray-300 italic">
            a senha que você cadastrou
          </span>
        </div>
        <p className="text-xs text-yellow-500/80 mt-1">
          ⚠ Nunca compartilhe sua senha. Guarde em local seguro.
        </p>
      </div>

      <p className="text-xs text-gray-600">
        Não recebeu o e-mail? Verifique a caixa de spam ou{" "}
        <button
          onClick={() => window.location.reload()}
          className="text-blue-400 hover:underline"
        >
          tente novamente
        </button>
        .
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Página principal
// ─────────────────────────────────────────────────────────────────────────────

export default function CadastroPage() {
  const [isPending, startTransition] = useTransition();

  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    cargo: "",
    sexo: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const [showSenha, setShowSenha] = useState(false);
  const [cpfTocado, setCpfTocado] = useState(false);
  const [emailCadastrado, setEmailCadastrado] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  // Validações reativas
  const cpfValido = validarCPF(form.cpf);
  const resultadoSenha = validarSenha(form.senha);
  const senhasIguais =
    form.confirmarSenha.length > 0 && form.senha === form.confirmarSenha;

  const formularioValido =
    form.nome.trim().split(/\s+/).length >= 2 &&
    cpfValido &&
    form.cargo.trim().length >= 2 &&
    form.sexo !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email) &&
    resultadoSenha.valida &&
    senhasIguais;

  function handleCPF(valor: string) {
    setForm((f) => ({ ...f, cpf: formatarCPF(valor) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);

    if (!formularioValido) return;

    startTransition(async () => {
      const resultado = await registrarUsuario({
        nome: form.nome.trim(),
        cpf: form.cpf,
        cargo: form.cargo.trim(),
        sexo: form.sexo,
        email: form.email.trim().toLowerCase(),
        senha: form.senha,
      });

      if (resultado.sucesso) {
        setEmailCadastrado(form.email.trim().toLowerCase());
        setSucesso(true);
      } else {
        setErro(resultado.erro ?? "Erro inesperado. Tente novamente.");
      }
    });
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
            OCF
          </div>
          <h1 className="text-2xl font-bold text-white">ERP OCF</h1>
          <p className="text-sm text-gray-400 mt-1">
            {sucesso ? "Cadastro realizado!" : "Criar nova conta"}
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 shadow-xl">
          {sucesso ? (
            <PanelSucesso email={emailCadastrado} />
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Erro global */}
              {erro && (
                <div className="flex items-start gap-2.5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>{erro}</span>
                </div>
              )}

              {/* ── Nome Completo ── */}
              <Campo
                label="Nome Completo"
                icon={<User size={14} />}
                required
              >
                <input
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  value={form.nome}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, nome: e.target.value }))
                  }
                  placeholder="Nome e Sobrenome"
                  className={estiloInput}
                />
              </Campo>

              {/* ── CPF ── */}
              <Campo label="CPF" icon={<Hash size={14} />} required>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  inputMode="numeric"
                  value={form.cpf}
                  onChange={(e) => handleCPF(e.target.value)}
                  onBlur={() => setCpfTocado(true)}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className={`${estiloInput} ${
                    cpfTocado && !cpfValido
                      ? "border-red-500/50 focus:ring-red-500"
                      : cpfTocado && cpfValido
                        ? "border-green-500/40 focus:ring-green-500"
                        : ""
                  }`}
                />
                {cpfTocado && !cpfValido && (
                  <p className="text-xs text-red-400 mt-1">CPF inválido.</p>
                )}
              </Campo>

              {/* ── Cargo + Sexo (linha) ── */}
              <div className="grid grid-cols-2 gap-3">
                <Campo label="Cargo" icon={<Briefcase size={14} />} required>
                  <input
                    type="text"
                    required
                    autoComplete="organization-title"
                    value={form.cargo}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, cargo: e.target.value }))
                    }
                    placeholder="Ex: Analista"
                    className={estiloInput}
                  />
                </Campo>

                <Campo label="Sexo" icon={<Users size={14} />} required>
                  <select
                    required
                    aria-label="Sexo"
                    value={form.sexo}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, sexo: e.target.value }))
                    }
                    className={`${estiloInput} ${form.sexo === "" ? "text-gray-500" : "text-white"}`}
                  >
                    <option value="" disabled>
                      Selecionar
                    </option>
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                    <option value="outro">Outro</option>
                    <option value="nao_informar">Prefiro não informar</option>
                  </select>
                </Campo>
              </div>

              {/* ── E-mail ── */}
              <Campo label="E-mail" icon={<Mail size={14} />} required>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      email: e.target.value,
                    }))
                  }
                  placeholder="seu@email.com"
                  className={estiloInput}
                />
                <p className="text-xs text-gray-600 mt-1">
                  Este será seu nome de usuário para entrar no sistema.
                </p>
              </Campo>

              {/* ── Senha ── */}
              <Campo label="Senha" icon={<Lock size={14} />} required>
                <div className="relative">
                  <input
                    type={showSenha ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={form.senha}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, senha: e.target.value }))
                    }
                    placeholder="Crie uma senha segura"
                    className={`${estiloInput} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSenha((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    tabIndex={-1}
                  >
                    {showSenha ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {form.senha.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    <BarraForca forca={resultadoSenha.forca} />
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-1 mt-2">
                      {resultadoSenha.criterios.map((c) => (
                        <CriterioItem key={c.label} criterio={c} />
                      ))}
                    </ul>
                  </div>
                )}
              </Campo>

              {/* ── Confirmar Senha ── */}
              <Campo
                label="Confirmar Senha"
                icon={<Lock size={14} />}
                required
              >
                <input
                  type={showSenha ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  value={form.confirmarSenha}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      confirmarSenha: e.target.value,
                    }))
                  }
                  placeholder="Repita a senha"
                  className={`${estiloInput} ${
                    form.confirmarSenha.length > 0
                      ? !senhasIguais
                        ? "border-red-500/50 focus:ring-red-500"
                        : "border-green-500/40 focus:ring-green-500"
                      : ""
                  }`}
                />
                {form.confirmarSenha.length > 0 && !senhasIguais && (
                  <p className="text-xs text-red-400 mt-1">
                    As senhas não coincidem.
                  </p>
                )}
              </Campo>

              {/* ── Botão ── */}
              <button
                type="submit"
                disabled={!formularioValido || isPending}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm transition-colors mt-2"
              >
                {isPending ? "Criando conta..." : "Criar conta"}
              </button>
            </form>
          )}
        </div>

        {!sucesso && (
          <div className="mt-5 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              Já tenho uma conta
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Utilitários internos de estilo
// ─────────────────────────────────────────────────────────────────────────────

const estiloInput =
  "w-full pl-9 pr-4 py-2.5 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 " +
  "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

interface CampoProps {
  label: string;
  icon: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
}

function Campo({ label, icon, required, children }: CampoProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}
