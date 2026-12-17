import { describe, expect, it } from "vitest";

import { restaurant } from "@/config/restaurant";
import { categories, products } from "@/data/products";
import { isTuesday, promotions } from "@/data/promotions";
import { formatPrice, productMessage, whatsappLink } from "@/utils/whatsapp";

describe("Cardápio da Burguer House", () => {
  it("usa o nome da marca na mensagem inicial do WhatsApp", () => {
    expect(new URL(whatsappLink()).searchParams.get("text")).toContain("Burguer House");
  });

  it("encaminha pedidos ao número de contato divulgado", () => {
    expect(restaurant.phone).toBe("(41) 90000-0000");
    expect(new URL(whatsappLink()).pathname).toBe("/5541900000000");
  });

  it("organiza os 18 produtos em cinco categorias", () => {
    expect(new Set(products.map(({ id }) => id)).size).toBe(18);

    const counts = categories
      .filter(({ id }) => id !== "all")
      .map(({ id }) => products.filter(({ category }) => category === id).length);

    expect(counts).toEqual([6, 3, 3, 3, 3]);
  });

  it("inclui o nome e o preço de cada produto na mensagem de pedido", () => {
    for (const product of products) {
      const url = new URL(whatsappLink(productMessage(product)));
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe(`/${restaurant.whatsapp}`);
      expect(url.searchParams.get("text")).toContain(product.name);
      expect(url.searchParams.get("text")).toContain(formatPrice(product.price));
    }

    expect(formatPrice(24.9)).toBe("R$ 24,90");
  });

  it("preserva a mensagem específica de cada promoção", () => {
    const messages = promotions.map(({ message }) => {
      const url = new URL(whatsappLink(message));
      return url.searchParams.get("text");
    });

    expect(messages).toEqual(promotions.map(({ message }) => message));
    expect(new Set(messages).size).toBe(3);
  });
});

describe("Promoção de terça-feira", () => {
  it.each([
    ["2026-12-22T02:59:59.999Z", false],
    ["2026-12-22T03:00:00.000Z", true],
    ["2026-12-23T02:59:59.999Z", true],
    ["2026-12-23T03:00:00.000Z", false],
  ])("segue o dia em São Paulo no instante %s", (instant, expected) => {
    expect(isTuesday(new Date(instant))).toBe(expected);
  });
});
