# Deployment Guide — Vercel + Cloudflare DNS

## 1. Pré-requisitos
- Conta Vercel (gratuita funciona)
- Domínio registado (ex: nunofernandes.kw.pt ou nunofernandes.pt)
- Acesso ao painel DNS (Cloudflare recomendado)

---

## 2. Deploy na Vercel

### Passo 1: Criar projeto na Vercel
1. Aceder a https://vercel.com e fazer login
2. Clicar **"Add New Project"**
3. Importar o repositório GitHub (ou fazer push do código)
4. Framework: **Next.js** (detectado automaticamente)
5. Clicar **"Deploy"**

### Passo 2: Configurar Environment Variables na Vercel
Em **Settings → Environment Variables**, adicionar:

```
MAKE_WEBHOOK_VENDEDOR = <URL do webhook Make>
MAKE_WEBHOOK_COMPRADOR = <URL do webhook Make>
NEXT_PUBLIC_CALENDLY_URL = https://calendly.com/nuno-fernandes/avaliacao
NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX
```

### Passo 3: Redeploy
Após configurar as variáveis, fazer **Redeploy** para aplicar.

---

## 3. Configurar Domínio Personalizado

### No painel Vercel:
1. Ir a **Settings → Domains**
2. Adicionar o domínio (ex: `nunofernandes.kw.pt`)
3. A Vercel fornece registos DNS para configurar

### No Cloudflare:
1. Aceder ao painel DNS do domínio
2. Adicionar registo **CNAME**:
   - Nome: `nunofernandes` (ou `@` para raiz)
   - Destino: `cname.vercel-dns.com`
   - **Proxy: OFF (cinzento)** para funcionar com Vercel
3. Aguardar propagação DNS (5-60 minutos)

### Verificar:
- Aceder ao domínio no browser
- Verificar que HTTPS está activo (certificado automático da Vercel)

---

## 4. Google Analytics 4

1. Aceder a https://analytics.google.com
2. Criar nova propriedade: "Nuno Fernandes Website"
3. Copiar o **Measurement ID** (formato: `G-XXXXXXXXXX`)
4. Adicionar como `NEXT_PUBLIC_GA_ID` nas environment variables da Vercel
5. Redeploy

---

## 5. Verificar Deployment

Após deploy, verificar:
- [ ] Site carrega no domínio personalizado
- [ ] HTTPS activo
- [ ] Todas as 4 línguas funcionam (PT, EN, FR, DE)
- [ ] Formulários de leads funcionam (testar com dados reais)
- [ ] Webhooks Make recebem dados
- [ ] Google Analytics regista visitas
- [ ] Lighthouse score >90 em todas as métricas

---

## 6. Manutenção

### Atualizar conteúdo dos imóveis:
1. Editar `/data/imoveis.ts`
2. Substituir imagens em `/public/images/imoveis/`
3. Fazer commit e push → Vercel faz redeploy automático

### Atualizar foto do Nuno:
1. Colocar nova foto em `/public/images/team/nuno-fernandes.jpg`
2. Commit e push

### Adicionar links sociais:
1. Editar `/data/client-info.ts`
2. Substituir `"#"` pelos links reais
3. Commit e push
