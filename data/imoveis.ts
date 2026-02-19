export type ImovelBadge = "ARRENDAMENTO" | "VENDA" | "VENDA · PREMIUM";

export interface Imovel {
  id: number;
  badge: ImovelBadge;
  tipologia: string;
  zona: string;
  preco: string;
  area: string;
  descricao: string;
  referencia?: string;
  foto: string;
  whatsappText: string;
}

export const imoveis: Imovel[] = [
  {
    id: 1,
    badge: "ARRENDAMENTO",
    tipologia: "Armazém / Garagem T0",
    zona: "Linda-a-Velha, Oeiras",
    preco: "2.300€/mês",
    area: "230 m²",
    descricao:
      "Toda a garagem do prédio, com 230 m² (útil: 207 m²). Junto à Av. Carolina Michaelis, a minutos da A5 e da Avenida Marginal. Acesso por rampa ou elevador, luz natural, WC completo e espaço de escritório.",
    foto: "/images/imoveis/imovel-1.jpg",
    whatsappText:
      "Ol%C3%A1+Nuno%2C+tenho+interesse+no+arm%C3%A9m%2Fgaragem+em+Linda-a-Velha+para+arrendamento.+Pode+dar-me+mais+informa%C3%A7%C3%B5es%3F",
  },
  {
    id: 2,
    badge: "VENDA",
    tipologia: "Apartamento T2",
    zona: "Carnaxide, Oeiras",
    preco: "350.000€",
    area: "65,77 m²",
    descricao:
      "Apartamento T2 junto ao centro cívico de Carnaxide. Localização privilegiada com acesso fácil a transportes, comércio e serviços. Ref. KWPT-025117.",
    referencia: "KWPT-025117",
    foto: "/images/imoveis/imovel-2.jpg",
    whatsappText:
      "Ol%C3%A1+Nuno%2C+tenho+interesse+no+apartamento+T2+em+Carnaxide+%28Ref.+KWPT-025117%29.+Pode+dar-me+mais+informa%C3%A7%C3%B5es%3F",
  },
  {
    id: 3,
    badge: "VENDA · PREMIUM",
    tipologia: "Moradia T6",
    zona: "Mafra — Centro Histórico",
    preco: "2.300.000€",
    area: "500 m² · Terreno 2.336 m²",
    descricao:
      "Moradia térrea no coração do centro histórico de Mafra, a metros do Palácio Nacional. Mármore tosco, 22 painéis fotovoltaicos, painéis solares, furo de água, jardim privado com sebe alta, 3 suítes e espaço multiusos de 100 m². A 15 min das praias da Ericeira.",
    foto: "/images/imoveis/imovel-3.jpg",
    whatsappText:
      "Ol%C3%A1+Nuno%2C+tenho+interesse+na+moradia+T6+no+centro+de+Mafra.+Pode+dar-me+mais+informa%C3%A7%C3%B5es%3F",
  },
  {
    id: 4,
    badge: "VENDA · PREMIUM",
    tipologia: "Quinta de Charme",
    zona: "Torres Vedras — Carvoeira",
    preco: "1.800.000€",
    area: "425 m² · Terreno 14,4 ha",
    descricao:
      "Quinta de charme em 14,4 hectares a 36 min de Lisboa. Piscina de água salgada, 2 lagos naturais, 2 poços, árvores de fruto e garagem para 3-4 carros. Privacidade total, natureza e conforto premium.",
    referencia: "KWPT-010833",
    foto: "/images/imoveis/imovel-4.jpg",
    whatsappText:
      "Ol%C3%A1+Nuno%2C+tenho+interesse+na+Quinta+em+Torres+Vedras+%28Ref.+KWPT-010833%29.+Pode+dar-me+mais+informa%C3%A7%C3%B5es%3F",
  },
];
