import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, products, type CategoryId } from "@/data/products";
import { formatPrice, productMessage } from "@/utils/whatsapp";
import { OrderLink } from "./layout";

export function Menu() {
  const [category, setCategory] = useState<CategoryId>("all");
  const filtered =
    category === "all" ? products : products.filter((product) => product.category === category);

  return (
    <section
      className="menu-section section-space"
      id="cardapio"
      aria-labelledby="menu-title"
      tabIndex={-1}
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Cardápio da casa</p>
            <h2 id="menu-title">
              Encontre seu
              <br className="desktop-break" /> próximo <em>favorito.</em>
            </h2>
          </div>
          <p>
            Do clássico ao irresistível. Tudo preparado na hora, com ingredientes fresquinhos e
            muito sabor.
          </p>
        </div>
        <div className="filter-bar">
          <div className="filters" role="group" aria-label="Categorias do cardápio">
            {categories.map(({ id, label }) => (
              <button
                type="button"
                key={id}
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="filter-count" role="status">
            {filtered.length} produtos
          </span>
        </div>
        <div className="product-grid" key={category}>
          {filtered.map((product) => (
            <article className="product" key={product.id}>
              <div className="product-photo">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  decoding="async"
                  width="606"
                  height="328"
                />
                {product.badge && <span className="product-badge">{product.badge}</span>}
              </div>
              <div className="product-body">
                <p className="product-category">
                  {categories.find(({ id }) => product.category === id)?.label}
                </p>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-bottom">
                  <strong>{formatPrice(product.price)}</strong>
                  <OrderLink
                    className="product-order"
                    message={productMessage(product)}
                    aria-label={`Pedir ${product.name} pelo WhatsApp`}
                  >
                    Pedir <ArrowUpRight size={17} />
                  </OrderLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
