import { ArrowDown, ArrowUpRight, Clock3, Flame, Leaf, MapPin, Phone, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { restaurant } from "@/config/restaurant";
import { isTuesday, promotions } from "@/data/promotions";
import { BurgerMark, OrderLink, WhatsAppIcon } from "./layout";

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="eyebrow">Artesanal de verdade.</p>
          <h1 id="hero-title">
            O sabor que
            <br className="hero-break" /> faz você <em>voltar.</em>
          </h1>
          <p className="hero-description">
            Hambúrgueres preparados na hora, ingredientes selecionados e combinações que transformam
            qualquer refeição em um momento especial.
          </p>
          <div className="hero-actions">
            <a href="#cardapio" className="button button-primary">
              Explorar cardápio <ArrowDown size={18} />
            </a>
            <OrderLink className="button button-outline">
              <WhatsAppIcon /> Pedir pelo WhatsApp
            </OrderLink>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-photo"
            src="/images/hero.webp"
            srcSet="/images/hero-small.webp 768w, /images/hero.webp 1440w"
            sizes="(max-width: 760px) 96vw, 55vw"
            width="1440"
            height="960"
            fetchPriority="high"
            alt="Hambúrguer artesanal duplo com cheddar, salada e pão brioche, servido sobre papel xadrez"
          />
          <div className="hero-stamp">
            <span>100% artesanal</span>
            <BurgerMark size={32} />
            <span>Feito na hora</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const highlights = [
  { icon: Leaf, label: "Ingredientes fresquinhos" },
  { icon: BurgerMark, label: "Hambúrguer artesanal" },
  { icon: Truck, label: "Entrega rápida" },
  { icon: Flame, label: "Muito sabor em cada mordida" },
];

export function Highlights() {
  return (
    <div className="highlights">
      <ul className="wrap" aria-label={`Diferenciais da ${restaurant.name}`}>
        {highlights.map(({ icon: Icon, label }) => (
          <li key={label}>
            <Icon size={29} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Offers({ showTuesdayInitially }: { showTuesdayInitially: boolean }) {
  const [showTuesday, setShowTuesday] = useState(showTuesdayInitially);

  useEffect(() => {
    let timer: number;

    function syncOffers() {
      window.clearTimeout(timer);
      const now = new Date();
      setShowTuesday(isTuesday(now));
      // A virada do dia cai no início de um minuto.
      timer = window.setTimeout(syncOffers, 60_000 - (now.getTime() % 60_000));
    }

    syncOffers();
    window.addEventListener("focus", syncOffers);
    document.addEventListener("visibilitychange", syncOffers);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", syncOffers);
      document.removeEventListener("visibilitychange", syncOffers);
    };
  }, []);

  const visiblePromotions = showTuesday
    ? promotions
    : promotions.filter(({ id }) => id !== "terca");

  return (
    <section
      className="offers section-space"
      id="promocoes"
      aria-labelledby="offers-title"
      tabIndex={-1}
    >
      <div className="wrap">
        <p className="eyebrow">Promoções</p>
        <h2 id="offers-title">
          Ofertas da <em>casa.</em>
        </h2>
        <div className={showTuesday ? "offer-grid" : "offer-grid offer-grid--standard"}>
          {visiblePromotions.map(
            ({ id, name, description, highlight, cta, image, portraitImage, alt, message }) => (
              <article className={`offer offer-${id}`} key={id}>
                <picture>
                  {showTuesday && portraitImage && (
                    <source media="(min-width: 761px)" srcSet={portraitImage} />
                  )}
                  <img
                    src={image}
                    alt={alt}
                    width="760"
                    height="504"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <div className="offer-copy">
                  <h3>{name}</h3>
                  <p>
                    {description} <strong>{highlight}</strong>.
                  </p>
                  <OrderLink message={message} className="offer-link">
                    {cta} <ArrowUpRight size={18} />
                  </OrderLink>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about section-space" id="sobre" aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap about-grid">
        <figure className="about-photo">
          <img
            src="/images/kitchen.webp"
            alt="Hambúrguer artesanal sendo preparado na chapa com uma espátula"
            width="1440"
            height="960"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <BurgerMark size={26} /> Da chapa à mesa
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow">Sobre nós</p>
          <h2 id="about-title">
            Mais que hambúrgueres, <em>bons momentos.</em>
          </h2>
          <p>
            A {restaurant.name} nasceu da vontade de reunir pessoas ao redor de uma boa comida.
            Acreditamos que um hambúrguer artesanal vai muito além dos ingredientes: ele carrega
            cuidado, dedicação e aquele sabor que faz a gente querer voltar.
          </p>
          <p>
            Selecionamos nossos ingredientes com carinho e preparamos cada pedido na hora, buscando
            entregar uma experiência especial em cada mordida.
          </p>
          <p className="about-signoff">Aqui, comida boa é feita para compartilhar.</p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { address, hours, phone, location } = restaurant;
  return (
    <section
      className="contact section-space"
      id="contato"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className="wrap">
        <p className="eyebrow">Localização e contato</p>
        <h2 id="contact-title">
          A próxima mordida está
          <br className="desktop-break" /> <em>mais perto</em> do que você imagina.
        </h2>
        <div className="contact-grid">
          <div className="contact-info">
            <dl>
              <div>
                <dt>
                  <MapPin size={23} /> Endereço
                </dt>
                <dd>{address}</dd>
              </div>
              <div>
                <dt>
                  <Clock3 size={23} /> Horários
                </dt>
                <dd>
                  {hours.map(({ days, time }) => (
                    <span key={days}>
                      {days}: {time}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Phone size={22} /> Telefone e WhatsApp
                </dt>
                <dd>{phone}</dd>
              </div>
            </dl>
            <OrderLink className="button button-primary">
              <WhatsAppIcon /> Falar no WhatsApp
            </OrderLink>
          </div>
          <div className="contact-location">
            {location.embedUrl ? (
              <iframe
                loading="lazy"
                src={location.embedUrl}
                title={`Mapa da ${restaurant.name}`}
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="location-art" aria-hidden="true">
                <span>
                  <MapPin size={35} />
                </span>
              </div>
            )}
            <div className="location-line">
              {!location.embedUrl && <small>Endereço demonstrativo.</small>}
              <a href={location.url} target="_blank" rel="noopener noreferrer">
                Consultar localização <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OrderBanner() {
  return (
    <section className="order-banner" aria-labelledby="order-title">
      <div className="wrap order-banner-inner">
        <div>
          <h2 id="order-title">
            Bateu aquela <em>fome?</em>
          </h2>
          <p>Seu próximo burger favorito está a uma mensagem de distância.</p>
        </div>
        <BurgerMark size={185} />
        <OrderLink className="button button-inverse">
          Fazer meu pedido <ArrowUpRight size={20} />
        </OrderLink>
      </div>
    </section>
  );
}
