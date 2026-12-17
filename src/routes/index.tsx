import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer, OrderLink, WhatsAppIcon } from "@/components/restaurant/layout";
import {
  About,
  Contact,
  Hero,
  Highlights,
  Offers,
  OrderBanner,
} from "@/components/restaurant/sections";
import { Menu } from "@/components/restaurant/menu";
import { isTuesday } from "@/data/promotions";

export const Route = createFileRoute("/")({
  component: Index,
  loader: () => ({ showTuesdayOffer: isTuesday() }),
  head: () => ({
    meta: [{ property: "og:image", content: "/images/hero.webp" }],
  }),
});

function Index() {
  const { showTuesdayOffer } = Route.useLoaderData();

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="announcement">
        <OrderLink>
          Feito na hora. <strong>Peça direto pelo WhatsApp.</strong>
        </OrderLink>
      </div>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Highlights />
        <Menu />
        <Offers showTuesdayInitially={showTuesdayOffer} />
        <About />
        <Contact />
        <OrderBanner />
      </main>
      <Footer />
      <OrderLink className="floating-order" aria-label="Pedir pelo WhatsApp">
        <WhatsAppIcon size={25} />
      </OrderLink>
    </>
  );
}
