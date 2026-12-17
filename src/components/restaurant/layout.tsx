import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { ArrowUpRight, Facebook, Instagram, Menu as MenuIcon, Moon, Sun, X } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { whatsappLink } from "@/utils/whatsapp";

const navigation = [
  { id: "inicio", label: "Início" },
  { id: "cardapio", label: "Cardápio" },
  { id: "promocoes", label: "Promoções" },
  { id: "sobre", label: "Sobre nós" },
  { id: "contato", label: "Contato" },
];

export function BurgerMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 17a14 11 0 0 1 28 0H6Zm0 12h28c0 4-3 6-7 6H13c-4 0-7-2-7-6Zm0-6c4-5 8 5 14 0s10 5 14 0M14 12l1-1m5-2 1 1m5 2 1-1" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.56 14.86L2 22l5.3-1.39A9.95 9.95 0 1 0 12.04 2Zm0 18a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.14.82.84-3.06-.2-.31A8.27 8.27 0 1 1 12.04 20Zm4.53-6.2c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.12-.17.25-.65.81-.8.98-.14.16-.28.18-.53.06-.25-.13-1.05-.39-2-1.24a7.62 7.62 0 0 1-1.39-1.73c-.14-.25 0-.38.11-.5.11-.11.25-.29.38-.44.12-.14.16-.25.24-.41.09-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.49-.4-.42-.55-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.9 2.41 1.02 2.58c.12.16 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3Z" />
    </svg>
  );
}

export function OrderLink({
  message,
  ...props
}: Omit<ComponentPropsWithoutRef<"a">, "href"> & { message?: string }) {
  return <a {...props} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" />;
}

function Brand({ onClick }: Pick<ComponentPropsWithoutRef<"a">, "onClick">) {
  return (
    <a className="brand" href="#inicio" onClick={onClick}>
      <span className="brand-mark">
        <BurgerMark size={30} />
      </span>
      <span>
        <strong>{restaurant.name}</strong>
        <small>{restaurant.slogan}</small>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const firstNavLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setDark(document.documentElement.dataset["theme"] === "dark");
    const sections = navigation.map(({ id }) => document.getElementById(id)).reverse();
    let frame = 0;
    const update = () => {
      const threshold = (header.current?.offsetHeight ?? 72) + 34;
      const current = sections.find(
        (section) => section && section.getBoundingClientRect().top <= threshold,
      );
      setActive(current?.id ?? "inicio");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    firstNavLink.current?.focus({ preventScroll: true });

    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 900px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function selectSection(id: string) {
    if (open) document.getElementById(id)?.focus({ preventScroll: true });
    setOpen(false);
  }

  function changeTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset["theme"] = next;
    setDark(next === "dark");
    try {
      localStorage.setItem("burger-house-theme", next);
    } catch {
      /* Theme still applies for this visit. */
    }
  }

  return (
    <header
      ref={header}
      className="site-header"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <Brand onClick={() => selectSection("inicio")} />
        <nav
          aria-label="Navegação principal"
          id="main-navigation"
          className={`main-nav${open ? " is-open" : ""}`}
        >
          {navigation.map(({ id, label }, index) => (
            <a
              key={id}
              ref={index === 0 ? firstNavLink : undefined}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => selectSection(id)}
            >
              {label}
            </a>
          ))}
          <OrderLink className="button button-primary mobile-order">
            Peça agora <ArrowUpRight size={17} />
          </OrderLink>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            onClick={changeTheme}
            aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {dark ? <Sun size={19} /> : <Moon size={18} />}
          </button>
          <OrderLink className="button button-primary header-order">
            Peça agora <ArrowUpRight size={17} />
          </OrderLink>
          <button
            ref={toggle}
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X size={23} /> : <MenuIcon size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { address, hours, phone, social } = restaurant;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              Hambúrguer artesanal, ingredientes de verdade e bons momentos à mesa. Feito com
              carinho, sempre.
            </p>
            <div className="social-links">
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={19} />
                </a>
              )}
              {social.facebook && (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={19} />
                </a>
              )}
              <OrderLink aria-label="WhatsApp">
                <WhatsAppIcon />
              </OrderLink>
            </div>
          </div>
          <nav aria-label="Navegação do rodapé">
            <h2>Explore</h2>
            {navigation.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <h2>Encontre a gente</h2>
            <address>
              {address}
              <br />
              {phone}
            </address>
            <a href="#contato">
              Localização e contato <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h2>Horários</h2>
            <ul>
              {hours.map(({ days, time }) => (
                <li key={days}>
                  {days}, {time}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© 2026 {restaurant.name}. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}
