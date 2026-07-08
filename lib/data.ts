import type { Category, LookbookShot, Product, Testimonial } from "./types";

/* ------------------------------------------------------------------
 * IMÁGENES PLACEHOLDER (Unsplash)
 * Para usar fotografía propia, reemplaza únicamente las URLs
 * de este archivo. Todo el sitio se alimenta de aquí.
 * ------------------------------------------------------------------ */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const HERO_IMAGE = u("photo-1490481651871-ab68de25d43d", 2400);

export const NAV_LINKS = [
  { label: "Colección", href: "#coleccion" },
  { label: "Categorías", href: "#categorias" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Historia", href: "#historia" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Oversized Hoodie 004",
    category: "Essentials",
    price: 1890,
    tag: "BEST SELLER",
    colors: ["#0a0a0a", "#8f8f8c", "#f5f5f3"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: u("photo-1556821840-3a63f95609a7"),
    hoverImage: u("photo-1620799140408-edc6dcb6d633"),
  },
  {
    id: "p2",
    name: "Boxy Tee Heavyweight",
    category: "Essentials",
    price: 890,
    tag: "NEW",
    colors: ["#f5f5f3", "#0a0a0a"],
    sizes: ["S", "M", "L", "XL"],
    image: u("photo-1521572163474-6864f9cf17ab"),
    hoverImage: u("photo-1583743814966-8936f5b7be1a"),
  },
  {
    id: "p3",
    name: "Cargo Pant Technical",
    category: "Bottoms",
    price: 2190,
    colors: ["#2b2b28", "#0a0a0a"],
    sizes: ["28", "30", "32", "34", "36"],
    image: u("photo-1591047139829-d91aecb6caea"),
    hoverImage: u("photo-1552374196-c4e7ffc6e126"),
  },
  {
    id: "p4",
    name: "Court Sneaker Low",
    category: "Sneakers",
    price: 3490,
    tag: "LIMITED",
    colors: ["#f5f5f3", "#0a0a0a", "#6b6b66"],
    sizes: ["25", "26", "27", "28", "29"],
    image: u("photo-1549298916-b41d501d3772"),
    hoverImage: u("photo-1595950653106-6c9ebd614d3a"),
  },
  {
    id: "p5",
    name: "Wool Overshirt",
    category: "Outerwear",
    price: 2790,
    tag: "NEW",
    colors: ["#3a3a36", "#0a0a0a"],
    sizes: ["S", "M", "L", "XL"],
    image: u("photo-1544022613-e87ca75a784a"),
    hoverImage: u("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "p6",
    name: "Relaxed Denim Stone",
    category: "Bottoms",
    price: 1990,
    colors: ["#4a5568", "#1a202c"],
    sizes: ["28", "30", "32", "34"],
    image: u("photo-1542272604-787c3835535d"),
    hoverImage: u("photo-1541099649105-f69ad21f3246"),
  },
  {
    id: "p7",
    name: "Utility Crossbody",
    category: "Accesorios",
    price: 1290,
    tag: "BEST SELLER",
    colors: ["#0a0a0a"],
    sizes: ["Única"],
    image: u("photo-1553062407-98eeb64c6a62"),
    hoverImage: u("photo-1548036328-c9fa89d128fa"),
  },
  {
    id: "p8",
    name: "Runner Sneaker Knit",
    category: "Sneakers",
    price: 3890,
    tag: "LIMITED",
    colors: ["#0a0a0a", "#8f8f8c"],
    sizes: ["25", "26", "27", "28"],
    image: u("photo-1600185365483-26d7a4cc7519"),
    hoverImage: u("photo-1552346154-21d32810aba3"),
  },
];

export const FEATURED = PRODUCTS.slice(0, 4);

export const CATEGORIES: Category[] = [
  { id: "c1", label: "Hombre", count: "48 piezas", image: u("photo-1617137968427-85924c800a22", 1600) },
  { id: "c2", label: "Mujer", count: "56 piezas", image: u("photo-1515886657613-9f3515b0c78f", 1600) },
  { id: "c3", label: "Accesorios", count: "24 piezas", image: u("photo-1553062407-98eeb64c6a62", 1600) },
  { id: "c4", label: "Sneakers", count: "18 piezas", image: u("photo-1552346154-21d32810aba3", 1600) },
];

export const LOOKBOOK: LookbookShot[] = [
  { id: "l1", image: u("photo-1509631179647-0177331693ae", 1800), caption: "Silueta 01 — Estructura", season: "FW26", span: true },
  { id: "l2", image: u("photo-1529139574466-a303027c1d8b", 1400), caption: "Silueta 02 — Capas", season: "FW26" },
  { id: "l3", image: u("photo-1496747611176-843222e1e57c", 1400), caption: "Silueta 03 — Contraste", season: "FW26" },
  { id: "l4", image: u("photo-1445205170230-053b83016050", 1800), caption: "Silueta 04 — Movimiento", season: "FW26", span: true },
];

export const STORY_IMAGES = {
  atelier: u("photo-1558769132-cb1aea458c5e", 1600),
  detail: u("photo-1441984904996-e0b6ba687e04", 1600),
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "La calidad de construcción no tiene nada que envidiarle a marcas europeas de tres veces el precio. El hoodie 004 es lo mejor que tengo en el clóset.",
    author: "Daniela R.",
    role: "Ciudad de México",
  },
  {
    id: "t2",
    quote:
      "Compré una pieza y terminé volviendo por cuatro más. El corte, el peso de la tela, los acabados — todo se siente deliberado.",
    author: "Marco A.",
    role: "Guadalajara",
  },
  {
    id: "t3",
    quote:
      "Por fin una marca mexicana con dirección de arte seria. Cada drop se siente como una colección, no como merch.",
    author: "Sofía T.",
    role: "Monterrey",
  },
];

export const INSTAGRAM = [
  u("photo-1523398002811-999ca8dec234", 800),
  u("photo-1483985988355-763728e1935b", 800),
  u("photo-1487222477894-8943e31ef7b2", 800),
  u("photo-1524504388940-b1c1722653e1", 800),
  u("photo-1539109136881-3be0616acf4b", 800),
  u("photo-1581044777550-4cfa60707c03", 800),
];
