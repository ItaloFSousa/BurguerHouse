const restaurantWeekday = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  weekday: "short",
});

export function isTuesday(date = new Date()) {
  return restaurantWeekday.format(date) === "Tue";
}

export const promotions = [
  {
    id: "terca",
    name: "Terça do Burguer",
    description: "Qualquer hambúrguer clássico por apenas",
    highlight: "R$ 19,90",
    cta: "Aproveitar oferta",
    image: "/images/promo-classic.webp",
    alt: "Hambúrguer clássico com queijo, alface e tomate",
    message: "Olá! Gostaria de aproveitar a Terça do Burguer e pedir um clássico por R$ 19,90.",
  },
  {
    id: "combo",
    name: "Combo em Dobro",
    description: "Dois hambúrgueres e uma batata grande por",
    highlight: "R$ 59,90",
    cta: "Pedir agora",
    image: "/images/promo-double.webp",
    portraitImage: "/images/promo-double-portrait.webp",
    alt: "Dois hambúrgueres clássicos e uma porção grande de batata frita",
    message: "Olá! Gostaria de pedir o Combo em Dobro de R$ 59,90.",
  },
  {
    id: "happy-hour",
    name: "Happy Hour",
    description: "Milkshake cremoso com",
    highlight: "30% de desconto",
    cta: "Quero o meu",
    image: "/images/promo-milkshake.webp",
    alt: "Milkshake cremoso com cobertura de chocolate",
    message: "Olá! Gostaria de pedir um milkshake com o desconto de 30% do Happy Hour.",
  },
];
