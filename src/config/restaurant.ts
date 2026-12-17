const address = "Rua das Flores, 250 — Centro";
const phone = "(41) 98523-6482";

const social: Record<"instagram" | "facebook", string | null> = {
  instagram: null,
  facebook: null,
};

const location: { url: string; embedUrl: string | null } = {
  url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  // Configure o mapa incorporado após verificar a localização comercial.
  embedUrl: null,
};

export const restaurant = {
  name: "Burguer House",
  slogan: "Sabor que reúne.",
  // Endereço demonstrativo das referências.
  address,
  phone,
  whatsapp: `55${phone.replace(/\D/g, "")}`,
  hours: [
    { days: "Segunda a quinta", time: "18h às 23h" },
    { days: "Sexta e sábado", time: "18h à 00h" },
    { days: "Domingo", time: "18h às 22h" },
  ],
  location,
  social,
};
