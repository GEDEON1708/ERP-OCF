import type { NextConfig } from "next";

const securityHeaders = [
  // Impede que o site seja embutido em iframes (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Impede que o browser adivinhe o Content-Type
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Controla o que é enviado no cabeçalho Referer
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Desativa APIs sensíveis do browser
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Força HTTPS por 2 anos (ativo em produção)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Content Security Policy
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      // Permite conexão somente com o Supabase do projeto
      "connect-src 'self' https://tioftdumgferycahbzhx.supabase.co wss://tioftdumgferycahbzhx.supabase.co",
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  devIndicators: {
    position: "bottom-right",
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
