export const categories = [
  { id: "all", label: "Todos" },
  { id: "burgers", label: "Hambúrgueres" },
  { id: "combos", label: "Combos" },
  { id: "sides", label: "Porções" },
  { id: "drinks", label: "Bebidas" },
  { id: "desserts", label: "Sobremesas" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<CategoryId, "all">;
  image: string;
  alt: string;
  badge?: string;
};

const items: Omit<Product, "image">[] = [
  {
    id: "classic",
    name: "Classic Burger",
    description: "Blend artesanal, queijo, alface, tomate e molho da casa.",
    price: 24.9,
    category: "burgers",
    alt: "Hambúrguer com alface, tomate e queijo em pão com gergelim",
  },
  {
    id: "cheddar",
    name: "Cheddar Explosion",
    description: "Dois blends suculentos, muito cheddar cremoso, cebola roxa e bacon crocante.",
    price: 29.9,
    category: "burgers",
    alt: "Hambúrguer duplo com cheddar derretido e cebola roxa",
    badge: "Queridinho",
  },
  {
    id: "bacon",
    name: "Bacon Supreme",
    description: "Bacon crocante, queijo prato e maionese defumada.",
    price: 32.9,
    category: "burgers",
    alt: "Hambúrguer com fatias de bacon e queijo derretido",
  },
  {
    id: "double",
    name: "Double House",
    description: "Dois blends suculentos, queijo duplo e molho especial.",
    price: 36.9,
    category: "burgers",
    alt: "Hambúrguer duplo com queijo, molho da casa e alface",
    badge: "Mais pedido",
  },
  {
    id: "chicken",
    name: "Chicken Crispy",
    description: "Frango crocante, queijo, alface e molho levemente picante.",
    price: 27.9,
    category: "burgers",
    alt: "Hambúrguer de frango empanado com queijo e molho",
  },
  {
    id: "veggie",
    name: "Veggie Burger",
    description: "Burger de grão-de-bico, queijo, rúcula e molho de ervas.",
    price: 28.9,
    category: "burgers",
    alt: "Hambúrguer de grão-de-bico com tomate e folhas verdes",
  },
  {
    id: "combo-classic",
    name: "Combo Classic",
    description: "Classic Burger, batata individual e bebida em lata.",
    price: 34.9,
    category: "combos",
    alt: "Classic Burger com batatas fritas e uma lata de refrigerante",
  },
  {
    id: "combo-bacon",
    name: "Combo Bacon",
    description: "Bacon Supreme, batata individual e Coca-Cola em lata.",
    price: 42.9,
    category: "combos",
    alt: "Bacon Supreme com batatas fritas e lata de Coca-Cola",
    badge: "Oferta",
  },
  {
    id: "combo-double",
    name: "Combo Double",
    description: "Double House, batata individual e bebida geladinha.",
    price: 46.9,
    category: "combos",
    alt: "Double House com batatas fritas e uma lata de refrigerante",
  },
  {
    id: "fries",
    name: "Batata Frita",
    description: "Porção crocante, douradinha e com sal na medida.",
    price: 18.9,
    category: "sides",
    alt: "Porção de batatas fritas douradas",
  },
  {
    id: "loaded-fries",
    name: "Batata com Cheddar e Bacon",
    description: "Batata crocante coberta com cheddar e bacon.",
    price: 26.9,
    category: "sides",
    alt: "Batatas fritas cobertas por cheddar derretido e pedaços de bacon",
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    description: "Anéis de cebola empanados, crocantes por fora.",
    price: 21.9,
    category: "sides",
    alt: "Porção de anéis de cebola empanados e dourados",
  },
  {
    id: "coke",
    name: "Coca-Cola Lata",
    description: "Lata de 350 ml, sempre bem geladinha.",
    price: 6,
    category: "drinks",
    alt: "Lata vermelha de Coca-Cola",
  },
  {
    id: "pepsi",
    name: "Pepsi Lata",
    description: "Lata de 350 ml para acompanhar seu burger.",
    price: 6,
    category: "drinks",
    alt: "Lata azul de Pepsi",
  },
  {
    id: "juice",
    name: "Suco Natural",
    description: "Suco natural feito na hora. Consulte os sabores.",
    price: 9,
    category: "drinks",
    alt: "Copo de suco de laranja com uma fatia da fruta",
  },
  {
    id: "milkshake",
    name: "Milkshake",
    description: "Cremoso, feito com sorvete e muito carinho.",
    price: 15.9,
    category: "desserts",
    alt: "Milkshake de chocolate com calda e cobertura cremosa",
    badge: "30% OFF",
  },
  {
    id: "brownie",
    name: "Brownie",
    description: "Brownie de chocolate com casquinha crocante e interior macio.",
    price: 17.9,
    category: "desserts",
    alt: "Brownie de chocolate em um prato de cerâmica",
  },
  {
    id: "churros",
    name: "Churros da Casa",
    description: "Churros douradinhos com doce de leite.",
    price: 14.9,
    category: "desserts",
    alt: "Churros com açúcar e canela acompanhados de doce de leite",
  },
];

export const products: Product[] = items.map((item) => ({
  ...item,
  image: `/images/${item.id}.webp`,
}));
