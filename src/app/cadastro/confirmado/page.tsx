import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

/**
 * Página exibida após o usuário clicar no link de confirmação do e-mail.
 * O /auth/callback já processou o token e criou a sessão antes de redirecionar aqui.
 */
export default function CadastroConfirmadoPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
            OCF
          </div>
          <h1 className="text-2xl font-bold text-white">ERP OCF</h1>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl text-center space-y-5">
          {/* Ícone de sucesso */}
          <div className="w-16 h-16 bg-green-500/15 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={34} className="text-green-400" />
          </div>

          {/* Título e mensagem */}
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white">
              Conta confirmada!
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Seu e-mail foi verificado com sucesso. Sua conta está ativa e
              pronta para uso.
            </p>
          </div>

          {/* Separador */}
          <div className="border-t border-gray-800" />

          {/* Instruções */}
          <div className="bg-gray-800/50 rounded-xl p-4 text-left space-y-2">
            <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
              Próximo passo
            </p>
            <p className="text-sm text-gray-400">
              Acesse o sistema com o{" "}
              <span className="text-white">e-mail</span> e a{" "}
              <span className="text-white">senha</span> que você cadastrou.
            </p>
          </div>

          {/* Botão de login */}
          <Link
            href="/login"
            className="block w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors"
          >
            Entrar no sistema
          </Link>
        </div>

        <p className="text-center text-xs text-gray-700 mt-5">
          ERP OCF &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
