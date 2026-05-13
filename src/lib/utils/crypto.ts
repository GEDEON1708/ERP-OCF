/**
 * ATENÇÃO: Módulo exclusivamente servidor.
 * NUNCA importar em Client Components nem em código que rode no browser.
 *
 * Criptografia AES-256-GCM para dados pessoais sensíveis (CPF, etc.).
 * GCM fornece autenticação integrada — detecta qualquer adulteração nos dados.
 *
 * Chave: variável CPF_ENCRYPTION_KEY no .env (64 caracteres hex = 32 bytes).
 * Para gerar uma chave segura:
 *   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
 */

import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

function obterChave(): Buffer {
  const chave = process.env.CPF_ENCRYPTION_KEY;
  if (!chave || chave.length !== 64) {
    throw new Error(
      "[Crypto] CPF_ENCRYPTION_KEY ausente ou com tamanho inválido. " +
        "Deve ter 64 caracteres hexadecimais (32 bytes)."
    );
  }
  return Buffer.from(chave, "hex");
}

/**
 * Criptografa um dado sensível (ex: CPF sem formatação).
 *
 * @returns String no formato `base64(iv):base64(authTag):base64(ciphertext)`
 */
export function encryptarDado(texto: string): string {
  const chave = obterChave();
  const iv = randomBytes(12); // 96 bits — tamanho recomendado para GCM

  const cipher = createCipheriv("aes-256-gcm", chave, iv);
  const encrypted = Buffer.concat([
    cipher.update(texto, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag(); // 128 bits de autenticação

  return [
    iv.toString("base64"),
    tag.toString("base64"),
    encrypted.toString("base64"),
  ].join(":");
}

/**
 * Descriptografa um dado gerado por `encryptarDado`.
 * Lança erro se os dados foram adulterados (falha na tag GCM).
 */
export function decryptarDado(dado: string): string {
  const chave = obterChave();
  const partes = dado.split(":");

  if (partes.length !== 3) {
    throw new Error("[Crypto] Formato de dado criptografado inválido.");
  }

  const [ivB64, tagB64, encB64] = partes;

  const decipher = createDecipheriv(
    "aes-256-gcm",
    chave,
    Buffer.from(ivB64, "base64")
  );
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));

  return (
    decipher.update(Buffer.from(encB64, "base64"), undefined, "utf8") +
    decipher.final("utf8")
  );
}
