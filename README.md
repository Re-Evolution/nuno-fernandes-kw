# Nuno Fernandes | Keller Williams — Landing Page

Site profissional para consultor imobiliário Nuno Fernandes, Keller Williams Lisboa.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animações)
- **next-intl** (4 línguas: PT, EN, FR, DE)
- **@vercel/analytics** + **@vercel/speed-insights**

## Instalação

```bash
npm install
cp .env.local.example .env.local
# Preencher variáveis em .env.local
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) → redireciona para `/pt`.

## Scripts

```bash
npm run dev      # Desenvolvimento (http://localhost:3000)
npm run build    # Build de produção
npm run start    # Servidor de produção
```

## Estrutura

```
/app/
  /[locale]/          → Páginas com i18n (pt, en, fr, de)
    layout.tsx        → Layout com metadata, Header, Footer
    page.tsx          → Homepage (orquestra secções)
    /privacy/         → Política de Privacidade RGPD
    /terms/           → Termos de Serviço
  /api/
    /lead-vendedor/   → POST — submissão formulário vendedor
    /lead-comprador/  → POST — submissão formulário comprador
  sitemap.ts          → Sitemap automático
  robots.ts           → robots.txt

/components/
  /sections/          → Secções da homepage
  /ui/                → Componentes reutilizáveis

/data/
  client-info.ts      → Dados do consultor
  imoveis.ts          → Array de imóveis (editar para atualizar)

/lib/
  analytics.ts        → Helpers GA4
  i18n.ts             → Configuração next-intl
  navigation.ts       → Navegação tipada next-intl

/messages/
  pt.json, en.json, fr.json, de.json

/docs/
  AUTOMATIONS_SETUP.md
  DEPLOYMENT.md
  IMAGE_SETUP.md
  USER_NOTES.md
```

## Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID |
| `MAKE_WEBHOOK_VENDEDOR` | URL webhook Make para leads vendedor |
| `MAKE_WEBHOOK_COMPRADOR` | URL webhook Make para leads comprador |
| `NEXT_PUBLIC_CALENDLY_URL` | URL Calendly para agendamento |

## Deploy

Ver [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para instruções completas.

## Automações

Ver [docs/AUTOMATIONS_SETUP.md](docs/AUTOMATIONS_SETUP.md) para Make.com + Calendly.

## Imagens

Ver [docs/IMAGE_SETUP.md](docs/IMAGE_SETUP.md) para guia de substituição.

## Pendentes

Ver [docs/USER_NOTES.md](docs/USER_NOTES.md) para lista de items pendentes.
