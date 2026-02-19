# Notas para o Nuno — Decisões Pendentes

## 🔴 URGENTE — Antes do Lançamento

### 1. Foto Profissional
- **O quê:** Foto profissional do Nuno para a secção Hero e Sobre
- **Onde colocar:** `/public/images/team/nuno-fernandes.jpg`
- **Dimensões:** Mínimo 800×800 px
- **Nota:** Por agora aparece um placeholder do Unsplash

### 2. Email Profissional
- **O quê:** O email atual (`carvalhovalecarlos@gmail.com`) parece ser pessoal
- **Recomendação:** Criar email profissional (ex: `nuno.fernandes@kwportugal.pt`)
- **Onde alterar:** `/data/client-info.ts` → `consultant.email`

### 3. Dados dos Imóveis (PDFs)
- **O quê:** 4 imóveis com "A preencher com PDF"
- **Onde alterar:** `/data/imoveis.ts`
- **Também:** Substituir fotos placeholder em `/public/images/imoveis/`

---

## 🟡 IMPORTANTE — Logo a seguir ao lançamento

### 4. Links Redes Sociais
- **Onde alterar:** `/data/client-info.ts` → `social.linkedin/instagram/facebook`
- **Atualmente:** Todos como `"#"` (placeholder)

### 5. Calendly
- **O quê:** Criar conta Calendly gratuita e tipo de reunião "Avaliação Imobiliária — 30 min"
- **URL a substituir:** `NEXT_PUBLIC_CALENDLY_URL` no `.env.local` (e na Vercel)
- **Instruções:** Ver `/docs/AUTOMATIONS_SETUP.md`

### 6. Google Analytics
- **O quê:** Criar propriedade GA4 e obter Measurement ID
- **Onde colocar:** `NEXT_PUBLIC_GA_ID` no `.env.local` (e na Vercel)

### 7. Webhooks Make
- **O quê:** Criar cenários no Make.com para receber leads dos formulários
- **Onde colocar:** `MAKE_WEBHOOK_VENDEDOR` e `MAKE_WEBHOOK_COMPRADOR`
- **Instruções:** Ver `/docs/AUTOMATIONS_SETUP.md`

---

## 🟢 QUANDO FOR POSSÍVEL

### 8. Testemunhos Reais
- **O quê:** Os 3 testemunhos apresentados são reais mas deve confirmar com os clientes se autorizam a publicação
- **Onde alterar:** `/messages/pt.json` → secção `testemunhos`
- **Nota no código:** `// TODO: substituir por testemunhos reais — contactar clientes do Nuno`

### 9. Imagem Open Graph
- **O quê:** Criar imagem 1200×630 px para partilha em redes sociais
- **Onde colocar:** `/public/images/og-image.jpg`
- **Ver:** `/docs/IMAGE_SETUP.md`

### 10. Domínio
- **O quê:** Decidir domínio final (nunofernandes.kw.pt, nunofernandes.pt, etc.)
- **Onde alterar:** Nos metadados do site (`app/layout.tsx` e `app/[locale]/layout.tsx`)
- **Ver:** `/docs/DEPLOYMENT.md`

---

## Decisões de Design

Todas as decisões de design foram tomadas com base no briefing fornecido:
- Paleta KW: vermelho `#E2001A`, branco, preto `#1A1A1A`, cinzento `#F5F5F5`
- Animações Framer Motion com stagger 0.2s
- Layout mobile-first
- Testemunhos em PT mesmo nas versões EN/FR/DE (mais autêntico, conforme pedido)
