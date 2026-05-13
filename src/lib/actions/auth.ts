"use server";

/**
 * Server Actions de Autenticação.
 * Todo processamento de dados sensíveis (CPF, validações críticas) ocorre
 * exclusivamente no servidor — nunca exposto ao cliente.
 */

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { encryptarDado } from "@/lib/utils/crypto";
import { validarCPF, validarSenha } from "@/lib/utils/validadores";

export interface ResultadoRegistro {
  sucesso: boolean;
  erro?: string;
}

export interface DadosRegistro {
  nome: string;
  cpf: string;
  cargo: string;
  sexo: string;
  email: string;
  senha: string;
}

/**
 * Registra um novo usuário no sistema.
 *
 * Fluxo de segurança:
 * 1. Todas as validações são refeitas server-side (nunca confiar só no cliente).
 * 2. CPF é criptografado com AES-256-GCM antes de qualquer persistência.
 * 3. A senha NUNCA é loggada, armazenada em texto puro ou transmitida.
 * 4. O Supabase Auth armazena a senha como hash bcrypt internamente.
 * 5. Um e-mail de confirmação é enviado — a conta só fica ativa após confirmação.
 */
export async function registrarUsuario(
  dados: DadosRegistro
): Promise<ResultadoRegistro> {
  // ── 1. Validação server-side ──────────────────────────────────────────────

  const nome = dados.nome?.trim() ?? "";
  if (nome.length < 3 || nome.length > 120) {
    return { sucesso: false, erro: "Nome inválido (3–120 caracteres)." };
  }
  // Rejeita nomes com apenas uma palavra (exige nome e sobrenome)
  if (nome.split(/\s+/).length < 2) {
    return {
      sucesso: false,
      erro: "Informe o nome completo (nome e sobrenome).",
    };
  }

  const cpfRaw = dados.cpf?.replace(/\D/g, "") ?? "";
  if (!validarCPF(cpfRaw)) {
    return { sucesso: false, erro: "CPF inválido." };
  }

  const cargo = dados.cargo?.trim() ?? "";
  if (cargo.length < 2 || cargo.length > 80) {
    return { sucesso: false, erro: "Cargo inválido (2–80 caracteres)." };
  }

  const sexosValidos = ["masculino", "feminino", "outro", "nao_informar"];
  if (!sexosValidos.includes(dados.sexo)) {
    return { sucesso: false, erro: "Sexo inválido." };
  }

  const email = dados.email?.trim().toLowerCase() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { sucesso: false, erro: "E-mail inválido." };
  }

  const resultadoSenha = validarSenha(dados.senha ?? "");
  if (!resultadoSenha.valida) {
    return {
      sucesso: false,
      erro: "A senha não atende os requisitos de segurança.",
    };
  }

  // ── 2. Criptografia do CPF (servidor, antes de qualquer persistência) ─────

  let cpfCriptografado: string;
  try {
    cpfCriptografado = encryptarDado(cpfRaw);
  } catch {
    // Não expõe detalhes do erro interno ao cliente
    return {
      sucesso: false,
      erro: "Erro de configuração de segurança. Contate o administrador.",
    };
  }

  // ── 3. Determinar origin para o link de confirmação ───────────────────────

  const headersList = await headers();
  const forwardedHost = headersList.get("x-forwarded-host");
  const forwardedProto = headersList.get("x-forwarded-proto") ?? "https";
  const host = headersList.get("host") ?? "localhost:3000";

  const origin = forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : host.startsWith("localhost")
      ? `http://${host}`
      : `https://${host}`;

  // ── 4. Criar conta no Supabase Auth ───────────────────────────────────────

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password: dados.senha,
    options: {
      // Metadados salvos em auth.users.raw_user_meta_data
      // O trigger `on_auth_user_created` os copia para public.perfis
      data: {
        nome,
        cpf: cpfCriptografado, // somente o valor criptografado
        cargo,
        sexo: dados.sexo,
        papel: "operador", // papel padrão — admin pode elevar depois
      },
      // URL para onde o link do e-mail de confirmação aponta
      emailRedirectTo: `${origin}/auth/callback?next=/cadastro/confirmado`,
    },
  });

  if (error) {
    // Tratar mensagem de erro de forma segura (sem vazar detalhes internos)
    if (
      error.message.toLowerCase().includes("already registered") ||
      error.message.toLowerCase().includes("already been registered") ||
      error.status === 422
    ) {
      return { sucesso: false, erro: "Este e-mail já está cadastrado." };
    }
    return {
      sucesso: false,
      erro: "Não foi possível criar a conta. Tente novamente em instantes.",
    };
  }

  return { sucesso: true };
}
