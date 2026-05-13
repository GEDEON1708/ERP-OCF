"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react";

export default function RedefinirSenhaPage() {
  const router = useRouter();
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState(false);
  // Verifica se o usuário chegou aqui com uma sessão válida (via link do email)
  const [sessaoValida, setSessaoValida] = useState<boolean | null>(null);

  useEffect(() => {
    // O callback já trocou o token por sessão antes de redirecionar aqui.
    // Basta verificar se há sessão ativa.
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      setSessaoValida(!!data.session);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);

    if (senha.length < 8) {
      setErro("A senha deve ter no mínimo 8 caracteres.");
      return;
    }
    if (senha !== confirmacao) {
      setErro("As senhas não coincidem.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: senha });

    if (error) {
      setErro("Não foi possível redefinir a senha. O link pode ter expirado.");
      setLoading(false);
      return;
    }

    setSucesso(true);
    setLoading(false);
    // Redireciona para o sistema após 2 segundos
    setTimeout(() => router.push("/"), 2000);
  }

  if (sessaoValida === null) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (sessaoValida === false) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-7 text-center space-y-4">
          <div className="w-14 h-14 bg-red-500/15 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle size={28} className="text-red-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Link inválido ou expirado</h2>
            <p className="text-sm text-gray-400 mt-2">
              Este link de redefinição expirou ou já foi utilizado.
              Solicite um novo link.
            </p>
          </div>
          <a
            href="/login/esqueci-senha"
            className="block w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm transition-colors"
          >
            Solicitar novo link
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
            OCF
          </div>
          <h1 className="text-2xl font-bold text-white">ERP OCF</h1>
          <p className="text-sm text-gray-400 mt-1">Criar nova senha</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 shadow-xl">
          {sucesso ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-green-500/15 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} className="text-green-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Senha redefinida!</h2>
                <p className="text-sm text-gray-400 mt-2">
                  Sua nova senha foi salva com sucesso. Redirecionando...
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-white">Nova senha</h2>
                <p className="text-sm text-gray-400 mt-1">
                  Escolha uma senha forte com no mínimo 8 caracteres.
                </p>
              </div>

              {erro && (
                <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  {erro}
                </div>
              )}

              {/* Nova senha */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Nova senha
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type={showSenha ? "text" : "password"}
                    required
                    minLength={8}
                    autoFocus
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Mínimo 8 caracteres"
                    className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSenha(!showSenha)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showSenha ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {/* Indicador de força */}
                {senha.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          senha.length >= i * 3
                            ? senha.length >= 12
                              ? "bg-green-500"
                              : senha.length >= 8
                              ? "bg-yellow-500"
                              : "bg-red-500"
                            : "bg-gray-700"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Confirmação */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Confirmar senha
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type={showSenha ? "text" : "password"}
                    required
                    value={confirmacao}
                    onChange={(e) => setConfirmacao(e.target.value)}
                    placeholder="Repita a senha"
                    className={`w-full pl-10 pr-4 py-2.5 text-sm bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                      confirmacao && confirmacao !== senha
                        ? "border-red-500/50 focus:ring-red-500"
                        : confirmacao && confirmacao === senha
                        ? "border-green-500/50 focus:ring-green-500"
                        : "border-gray-700 focus:ring-blue-500"
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg text-sm transition-colors"
              >
                {loading ? "Salvando..." : "Salvar nova senha"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
