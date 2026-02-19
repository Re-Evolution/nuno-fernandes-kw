# Automações — Setup no Make.com

## Pré-requisitos
- Conta Make.com (gratuita ou Pro)
- Conta Calendly (gratuita basta)
- WhatsApp Business API (Twilio ou 360dialog — opcional para follow-up automático)

---

## Automação 1: Lead Vendedor → Make

O endpoint `/api/lead-vendedor` envia automaticamente os dados para o webhook Make quando configurado.

### Como configurar:
1. Criar cenário no Make.com
2. Adicionar módulo **Webhooks → Custom webhook**
3. Copiar URL do webhook
4. Colar em `.env.local` como `MAKE_WEBHOOK_VENDEDOR=<url>`
5. Na sequência Make:
   - Receber dados do webhook
   - Adicionar a Google Sheets (registo de leads)
   - Enviar email de notificação ao Nuno
   - Se `prazo_venda == "lead_quente"` → enviar WhatsApp imediato ao lead

---

## Automação 2: Lead Comprador → Make

Endpoint: `/api/lead-comprador`

### Como configurar:
1. Criar cenário no Make.com
2. Adicionar módulo **Webhooks → Custom webhook**
3. Copiar URL e colar como `MAKE_WEBHOOK_COMPRADOR=<url>`
4. Na sequência Make:
   - Adicionar a Google Sheets
   - Enviar notificação ao Nuno

---

## Automação 3: Calendly → Lembretes Automáticos

### Pré-requisito: Conta Calendly
1. Criar conta em https://calendly.com (plano gratuito funciona)
2. Criar tipo de reunião: "Avaliação Imobiliária — 30 min"
3. Ligar ao Google Calendar
4. Substituir `NEXT_PUBLIC_CALENDLY_URL` com a URL da reunião

### Lembretes (configurar no Calendly ou Make):
- T+0: Email/WhatsApp de confirmação → automático via Calendly
- T-24h: Lembrete "A sua reunião com o Nuno é amanhã" → criar no Calendly (Workflows) ou Make
- T-2h: Lembrete no próprio dia → idem

### Configuração no Make (alternativa):
1. Trigger: Calendly → New Event Created
2. Action 1: Aguardar 22h → Enviar WhatsApp/Email "Lembrete: reunião amanhã"
3. Action 2: Aguardar mais 2h → Enviar "Reunião daqui a 2h"

---

## Automação 4: Follow-up Leads Frias

Leads com `prazo_venda == "lead_fria"` entram em sequência de nurturing.

### Mensagens de Follow-up:

**Semana 2:**
> "Olá [nome], é o Nuno Fernandes da KW. Há alguma novidade relativamente ao seu imóvel em [zona]? Estou disponível para qualquer questão."

**Semana 6:**
> "Olá [nome], o Nuno Fernandes aqui. O mercado em [zona] tem estado ativo. Se precisar de uma avaliação atualizada, estou ao dispor."

**Semana 10:**
> "Olá [nome], última mensagem da minha parte. Se o timing para vender mudar, lembro que estou disponível para ajudar. Bom proveito!"

### Como configurar no Make:
1. Trigger: Webhook recebe lead com `prazo_venda == "lead_fria"`
2. Aguardar 14 dias → Enviar mensagem Semana 2
3. Aguardar mais 28 dias → Enviar mensagem Semana 6
4. Aguardar mais 28 dias → Enviar mensagem Semana 10

### WhatsApp Business API:
- Opção 1: Twilio (simples, pago por mensagem)
- Opção 2: 360dialog (mais económico em volume)
- Configurar no Make com módulo correspondente

---

## Variáveis de Ambiente necessárias

```env
MAKE_WEBHOOK_VENDEDOR=https://hook.eu1.make.com/xxx
MAKE_WEBHOOK_COMPRADOR=https://hook.eu1.make.com/yyy
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/nuno-fernandes/avaliacao
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```
