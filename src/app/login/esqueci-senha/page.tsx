"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErro(null);

    const supabase = createClient();

    // O Supabase envia um e-mail com link contendo um token seguro de uso único.
    // O link redireciona para /auth/callback?next=/login/redefinir-senha
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/login/redefinir-senha`,
    });

    if (error) {
      setErro("Não foi possível enviar o e-mail. Verifique o endereço informado.");
      setLoading(false);
      return;
    }

    setEnviado(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
            OCF
          </div>
          <h1 className="text-2xl font-bold text-white">ERP OCF</h1>
          <p className="text-sm text-gray-400 mt-1">Recuperação de acesso</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 shadow-xl">
          {enviado ? (
            /* Estado de sucesso */
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-green-500/15 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} className="text-green-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">E-mail enviado!</h2>
                <p className="text-sm text-gray-400 mt-2">
                  Enviamos um link de redefinição para{" "}
                  <span className="text-white font-medium">{email}</span>.
                  O link expira em <span className="text-white">1 hora</span>.
                </p>
                <p className="text-xs text-gray-500 mt-3">
                  Não recebeu? Verifique a caixa de spam ou tente novamente.
                </p>
              </div>
              <button
                onClick={() => { setEnviado(false); setEmail(""); }}
                className="w-full py-2.5 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Tentar com outro e-mail
              </button>
            </div>
          ) : (
            /* Formulário */
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-white">Esqueceu sua senha?</h2>
                <p className="text-sm text-gray-400 mt-1">
                  Informe seu e-mail e enviaremos um link para redefinir sua senha.
                </p>
              </div>

              {erro && (
                <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                  {erro}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  E-mail cadastrado
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg text-sm transition-colors"
              >
                {loading ? "Enviando..." : "Enviar link de redefinição"}
              </button>
            </form>
          )}
        </div>

        <div className="mt-5 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            Voltar ao login
          </Link>
        </div>
      </div>
    </div>
  );
}
