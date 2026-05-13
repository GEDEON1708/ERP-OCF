/**
 * Validadores e formatadores reutilizáveis.
 * Este módulo pode ser importado em Client Components (sem side effects de servidor).
 */

// ─────────────────────────────────────────
// CPF
// ─────────────────────────────────────────

/**
 * Valida CPF usando o algoritmo oficial da Receita Federal.
 * Aceita CPF formatado ("123.456.789-09") ou apenas dígitos.
 */
export function validarCPF(cpf: string): boolean {
  const apenas = cpf.replace(/\D/g, "");

  if (apenas.length !== 11) return false;
  // Rejeita sequências de dígitos iguais (ex: 111.111.111-11)
  if (/^(\d)\1{10}$/.test(apenas)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(apenas[i]) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(apenas[9])) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(apenas[i]) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;

  return resto === parseInt(apenas[10]);
}

/**
 * Aplica máscara de CPF em tempo real: "12345678901" → "123.456.789-01"
 * Ideal para handlers de onChange.
 */
export function formatarCPF(valor: string): string {
  const apenas = valor.replace(/\D/g, "").slice(0, 11);
  return apenas
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

/**
 * Mascara CPF para exibição: "12345678901" → "***.***.789-01"
 */
export function mascararCPF(cpf: string): string {
  const apenas = cpf.replace(/\D/g, "");
  if (apenas.length !== 11) return cpf;
  return `***.***.${apenas.slice(6, 9)}-${apenas.slice(9)}`;
}

// ─────────────────────────────────────────
// SENHA
// ─────────────────────────────────────────

export interface CriterioSenha {
  label: string;
  ok: boolean;
}

export interface ResultadoSenha {
  valida: boolean;
  criterios: CriterioSenha[];
  /** 0 (fraca) → 5 (muito forte) */
  forca: number;
}

/**
 * Valida senha conforme política do sistema:
 * mínimo 8 caracteres, maiúscula, minúscula, número, caractere especial.
 */
export function validarSenha(senha: string): ResultadoSenha {
  const criterios: CriterioSenha[] = [
    { label: "Mínimo 8 caracteres", ok: senha.length >= 8 },
    { label: "Uma letra maiúscula (A–Z)", ok: /[A-Z]/.test(senha) },
    { label: "Uma letra minúscula (a–z)", ok: /[a-z]/.test(senha) },
    { label: "Um número (0–9)", ok: /[0-9]/.test(senha) },
    { label: "Um caractere especial (!@#$…)", ok: /[^A-Za-z0-9]/.test(senha) },
  ];

  const passados = criterios.filter((c) => c.ok).length;

  return {
    valida: passados === criterios.length,
    criterios,
    forca: passados,
  };
}
