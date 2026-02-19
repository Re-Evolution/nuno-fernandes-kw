# Guia de Substituição de Imagens

## Lista de Imagens a Substituir

| Ficheiro | Descrição | Dimensões Ideais | Estado |
|----------|-----------|-----------------|--------|
| `/public/images/team/nuno-fernandes.jpg` | Foto profissional do Nuno | 800×800 px | **OBRIGATÓRIO** — fornecida pelo Nuno |
| `/public/images/hero/hero-bg.jpg` | Imagem de fundo do Hero | 1920×1080 px | Opcional (usa Unsplash por defeito) |
| `/public/images/imoveis/imovel-1.jpg` | Foto imóvel arrendamento | 800×600 px | A preencher com dados dos PDFs |
| `/public/images/imoveis/imovel-2.jpg` | Foto apartamento venda | 800×600 px | A preencher com dados dos PDFs |
| `/public/images/imoveis/imovel-3.jpg` | Foto moradia premium 1 | 800×600 px | A preencher com dados dos PDFs |
| `/public/images/imoveis/imovel-4.jpg` | Foto moradia premium 2 | 800×600 px | A preencher com dados dos PDFs |
| `/public/images/og-image.jpg` | Imagem Open Graph (partilha redes sociais) | 1200×630 px | Recomendado — criar com foto do Nuno + logótipo KW |

---

## Como Substituir uma Imagem

1. Obter a imagem no formato `.jpg` ou `.webp`
2. Redimensionar para as dimensões indicadas (manter proporção)
3. Comprimir para menos de 200KB (usar https://squoosh.app)
4. Colocar o ficheiro em `/public/images/[pasta]/[nome].jpg`
5. Fazer commit e redeploy na Vercel

---

## Foto Profissional do Nuno (PRIORITÁRIA)

A foto do Nuno é usada em:
- Secção Hero (lado direito, desktop)
- Secção Sobre (lado esquerdo)
- Favicon do browser
- Open Graph (partilha em redes sociais)

**Recomendações para a fotografia:**
- Fundo neutro ou exterior elegante
- Roupa formal/business
- Resolução mínima: 800×800 px
- Formato: JPG ou PNG
- Expressão profissional e acessível

---

## Imagens dos Imóveis

Após receber os PDFs com os dados dos imóveis:
1. Atualizar `/data/imoveis.ts` com tipologia, zona, preço e descrição
2. Substituir as imagens placeholder pelas fotos reais
3. Garantir que os textos WhatsApp das mensagens pré-preenchidas fazem referência ao imóvel correto

---

## Open Graph Image

Criar uma imagem 1200×630 px para partilha em redes sociais com:
- Fundo vermelho KW ou foto de Lisboa
- Foto do Nuno (lado direito)
- Texto: "Nuno Fernandes · Keller Williams"
- Tagline: "Consultor Imobiliário em Lisboa"

Guardar em `/public/images/og-image.jpg`.
