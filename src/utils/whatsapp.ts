import { restaurant } from "../config/restaurant";
import type { Product } from "../data/products";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrice(value: number) {
  return currency.format(value).replace("\u00a0", " ");
}

export function productMessage(product: Pick<Product, "name" | "price">) {
  return `Olá! Gostaria de pedir ${product.name} por ${formatPrice(product.price)}.`;
}

export function whatsappLink(message = `Olá! Gostaria de fazer um pedido na ${restaurant.name}.`) {
  return `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;
}
