# Queijos & Vinhos — Pastoral Familiar

MVP funcional de venda de números de rifa via Pix, com painel administrativo
e tela de sorteio. Ver a explicação completa de arquitetura, regras de
negócio e decisões no chat que acompanha este projeto.

## Rodando localmente

1. Instale as dependências:
   ```
   npm install
   ```
2. Crie um projeto gratuito em https://supabase.com
3. No SQL Editor do Supabase, rode o conteúdo de `supabase/schema.sql`
   (isso cria as tabelas e já popula os números de 001 a 200).
4. Copie `.env.example` para `.env.local` e preencha:
   - `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     (em Project Settings > API)
   - `SUPABASE_SERVICE_ROLE_KEY` (mesma tela — **nunca** exponha esta chave
     no frontend; ela só é usada dentro das rotas `app/api/**`)
   - `ADMIN_PASSWORD` — senha de acesso ao painel da organização
5. Ajuste a chave Pix em `lib/config.js` (`PIX_CHAVE`)
6. Rode:
   ```
   npm run dev
   ```
7. Acesse http://localhost:3000

## Deploy

1. Suba o projeto para um repositório no GitHub
2. Importe o repositório na Vercel (https://vercel.com) — plano gratuito é suficiente
3. Configure as mesmas variáveis de ambiente do `.env.local` em
   Project Settings > Environment Variables na Vercel
4. Deploy automático a cada push

## Estrutura de pastas

```
app/
  page.js                  Home
  numeros/                 Seleção de números
  cadastro/                Formulário do participante
  checkout/                Tela de pagamento Pix
  confirmacao/             Tela final para o participante
  admin/
    login/                 Login da organização
    dashboard/             Painel: status, busca, confirmação, export
    sorteio/                Tela de sorteio de brindes
  api/
    numbers/                GET cartela com status atual
    reserve/                 POST reserva números + cria participante/pagamento
    confirm-payment/         POST participante avisa que pagou (público)
    admin/
      stats/                 GET indicadores do dashboard
      participants/           GET busca participantes/pagamentos
      confirm-payment/        POST organização confirma pagamento (protegido)
      release/                 POST libera números não pagos (protegido)
      prizes/                  GET/POST brindes (protegido)
      draw/                    POST realiza um sorteio (protegido)
      export/                  GET exporta CSV (protegido)
components/
  NumberGrid.js             Grade de seleção de números (client component)
lib/
  supabaseClient.js         Clientes Supabase (browser e admin/service role)
  config.js                 Constantes do evento (preço, faixa, chave Pix)
supabase/
  schema.sql                Schema completo + seed da cartela 1-200
middleware.js                Protege /admin/* e /api/admin/* por cookie de sessão
```

## Evoluções sugeridas (fase 2)

- Envio automático de WhatsApp na confirmação (API oficial do WhatsApp Business
  ou serviços como Z-API/Twilio)
- E-mail de confirmação (Resend, Postmark)
- Tempo de reserva visível com contador regressivo na tela de números
- Comprovante em PDF gerado após confirmação
- Login de admin com Supabase Auth (múltiplos usuários, cada um com sua senha)
- Suporte a múltiplos eventos na mesma instalação (multi-tenant)
