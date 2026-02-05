/**
 * Configurações gerais do site Seu Batista Chopp e Lanches
 * Edite este arquivo para personalizar informações do negócio
 */

export const siteConfig = {
  // Informações do negócio
  name: "Seu Batista Chopp e Lanches",
  shortName: "Seu Batista",
  slogan: "O sabor que une a família!",
  description: "Lanchonete tradicional em Marília com os melhores lanches, pizzas e chopp gelado. Ambiente familiar e acolhedor para todas as idades.",

  // Contato
  phone: "1434223024",
  phoneFormatted: "(14) 3422-3024",
  whatsapp: "551434223024",
  whatsappLink: "https://wa.me/551434223024",
  email: "Sseubatistalanches@gmail.com",

  // Endereço
  address: {
    street: "R. Santa Helena, 303",
    neighborhood: "Jardim Maria Izabel",
    city: "Marília",
    state: "SP",
    zipCode: "17513-322",
    full: "R. Santa Helena, 303 - Jardim Maria Izabel, Marília - SP, 17513-322",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=R.+Santa+Helena,+303+-+Jardim+Maria+Izabel,+Marília+-+SP,+17513-322"
  },

  // Horários de funcionamento
  hours: {
    weekdays: "17h00 às 00h00", // Terça a Domingo
    weekend: "17h00 às 00h00",
    closed: "Segunda-feira",
    description: "Terça a Domingo: 17h00 às 00h00 | Segunda: Fechado"
  },

  // Redes sociais
  social: {
    instagram: "https://www.instagram.com/seubatistalanchespizza/",
    instagramHandle: "@seubatistalanchespizza",
    facebook: "https://www.facebook.com/people/Seu-Batista-Chopp-Lanches/100088406324496/",
  },

  // Link de avaliação Google
  googleReviewLink: "https://www.google.com/search?sca_esv=38ba62465f8721b2&sxsrf=ANbL-n7UcmlPysfUYE2hn3oKPxtHXhqfpQ:1770225345087&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOcgAhF6lmbTBsLnce_KOlZoxEIMW__CsjZWm07hPUXgfD1frTHU1gXCcOP3dc6rntgW1NC7RizoD8f68UTykGfT_dw7QBdrbnmFvLvfphExJCJdC4sykPpEZBocU5C-Zr_9uQLU%3D&q=Seu+Batista+Chopp+%26+Lanches+Coment%C3%A1rios",

  // Mensagem padrão WhatsApp
  whatsappDefaultMessage: "Olá! Vim pelo site e gostaria de fazer um pedido 🍔",

  // Cores da marca (paleta de lanchonete)
  colors: {
    primary: "#E63946",      // Vermelho apetitoso
    secondary: "#F4A261",    // Laranja/mostarda
    accent: "#2A9D8F",       // Verde para destaques
    dark: "#1D3557",         // Azul escuro para textos
    light: "#F1FAEE",        // Branco off-white
    background: "#FFFBF5",   // Fundo creme suave
    warning: "#E9C46A",      // Amarelo para alertas
  },

  // SEO
  seo: {
    title: "Seu Batista Chopp e Lanches | Lanches e Pizzas em Marília",
    description: "Os melhores lanches, pizzas e chopp gelado de Marília. Ambiente familiar, preços justos e sabor incomparável. Peça pelo cardápio online!",
    keywords: "lanchonete marília, pizza marília, chopp marília, lanches, hamburguer, delivery marília, seu batista",
    ogImage: "/og-image.jpg", // Placeholder - adicionar imagem depois
  },

  // Responsável
  owner: {
    name: "Bruna",
    role: "Proprietária"
  }
} as const;

export type SiteConfig = typeof siteConfig;
