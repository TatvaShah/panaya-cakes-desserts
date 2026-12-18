import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "PANAYA Cakes & Desserts",
  shortName: "PANAYA",
  tagline: "Made with love, baked with joy. 100% eggless custom cakes, cupcakes, brownies and cheesecakes from a home bakery in Brampton.",
  category: "Eggless home bakery",
  schemaType: "Bakery",
  area: "Brampton, ON",
  siteUrl: "https://panaya-cakes-desserts-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "bakery-pastel",
    colors: { accent: "#8e1b2c" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Eggless home bakery in Brampton",
    headline: "Made with love, baked with joy",
    subhead: "PANAYA is a home based bakery in Brampton making 100% eggless custom cakes, bento cakes, cupcakes, brownies and cheesecakes, customized to your taste. From rose topped celebration cakes to tiny bento cakes, every treat is handcrafted with love. DM to place your order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/panaya.ca" },
    images: [
      { src: "/images/post-6.jpg", alt: "A heart shaped cake decorated with red roses and pearls", width: 1147, height: 1254 },
      { src: "/images/post-4.jpg", alt: "A chocolate drip cake topped with chocolates and a Happy Birthday topper", width: 1254, height: 1254 },
      { src: "/images/post-9.jpg", alt: "A white ruffled cake topped with a ring of red roses", width: 979, height: 967 },
    ],
    secondaryCta: { label: "See the cakes", href: "#gallery" },
  },

  highlights: [
    "100% eggless",
    "Custom cakes and bento cakes",
    "Cupcakes, brownies and cheesecakes",
    "Customized to your taste",
    "Home based in Brampton",
  ],

  about: {
    title: "Every sweet craving deserves a little magic",
    body: [
      "PANAYA Cakes & Desserts is a home based bakery in Brampton, Ontario, making 100% eggless custom cakes, cupcakes, brownies and cheesecakes.",
      "From your favourite flavours to personalized designs and special add ons, every treat is freshly made and customized to your taste. Dietary options are available upon request. DM us for your personalized quote.",
    ],
    image: { src: "/images/post-8.jpg", alt: "A white cake topped with red roses beside a candle", width: 1131, height: 1119 },
  },

  menu: {
    label: "Menu",
    title: "Cakes and desserts",
    variant: "list",
    showPrices: true,
    priceNote: "DM us for your personalized quote.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom cakes", description: "100% eggless custom cakes, personalized to your taste.", price: "from $24.99" },
          { name: "Bento cakes", description: "Tiny cakes for your special moments, customizable." },
          { name: "Rose topped cakes", description: "Celebration cakes decorated with hand placed roses." },
        ],
      },
      {
        title: "Desserts",
        items: [
          { name: "Cupcakes", description: "Fluffy cupcakes, customized to your taste.", price: "from $24.99" },
          { name: "Fudgy brownies", description: "Freshly made and customized to your taste.", price: "from $14.99" },
          { name: "Creamy cheesecakes", description: "Freshly made and customized to your taste.", price: "from $34.99" },
        ],
      },
    ],
    footnote: "100% eggless. Dietary options available upon request.",
  },

  gallery: {
    title: "Our cakes",
    items: [
      { src: "/images/post-6.jpg", width: 1147, height: 1254, alt: "A heart shaped cake decorated with red roses and pearls", caption: "Rose heart cake", href: "https://www.instagram.com/p/DgjdaUODc5J/" },
      { src: "/images/post-4.jpg", width: 1254, height: 1254, alt: "A chocolate drip cake topped with chocolates and a Happy Birthday topper", caption: "Chocolate drip cake", href: "https://www.instagram.com/p/DgvgZpdN4Cs/" },
      { src: "/images/post-9.jpg", width: 979, height: 967, alt: "A white ruffled cake topped with a ring of red roses", caption: "Rose topped cake", href: "https://www.instagram.com/p/Dgbr5RpjQXC/" },
      { src: "/images/post-1.jpg", width: 1206, height: 1608, alt: "A small white bento cake with a printed topper in a spotlight", caption: "Bento cake", href: "https://www.instagram.com/p/Dg9mB37EQIe/" },
      { src: "/images/post-8.jpg", width: 1131, height: 1119, alt: "A white cake topped with red roses beside a candle", caption: "Red rose cake", href: "https://www.instagram.com/p/Dgbr5RpjQXC/" },
      { src: "/images/post-3.jpg", width: 1206, height: 1608, alt: "A small bento cake with a printed topper on a gold board", caption: "Custom bento cake", href: "https://www.instagram.com/p/Dg9mB37EQIe/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "panaya.ca",
    embeds: ["https://www.instagram.com/p/DgjdaUODc5J/", "https://www.instagram.com/p/DgvgZpdN4Cs/", "https://www.instagram.com/p/Dg9mB37EQIe/"],
  },

  order: {
    label: "Order",
    title: "Order your cake",
    intro: "DM to place your order. Tell us the occasion, the date and the design you have in mind, and we will send you a personalized quote.",
    headerCtaLabel: "Order",
    dmMessage: "Hi PANAYA! I would like to place an order.\nOccasion:\nDate:\nDesign ideas:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/panaya.ca" },
    ],
    note: "Brampton, ON. Home based.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM to place your order, and we will send you a personalized quote." },
    { q: "Are your cakes eggless?", a: "Yes. Our cakes and desserts are 100% eggless." },
    { q: "Do you offer dietary options?", a: "Yes. Dietary options are available upon request." },
    { q: "Where are you located?", a: "Brampton, Ontario. We are a home based bakery." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/panaya.ca/" },
    ],
  },

  seo: {
    title: "PANAYA Cakes & Desserts | Eggless custom cakes in Brampton",
    description: "100% eggless custom cakes, bento cakes, cupcakes, brownies and cheesecakes from PANAYA, a home based bakery in Brampton. DM to order.",
    keywords: ["PANAYA Cakes & Desserts", "eggless cakes Brampton", "custom cakes Brampton", "bento cakes Brampton", "home bakery Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
