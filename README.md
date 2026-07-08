# VRTX — Landing page premium de streetwear

Landing page editorial dark-mode construida con **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons**. Compilada y verificada: página 100% estática, **First Load JS ≈ 153 kB**.

## Cómo correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
```

## Estructura

```
app/                  Layout raíz (fuentes, SEO, providers) y página
components/
  layout/             Navbar, MobileMenu, CartDrawer, Footer, BackToTop
  sections/           Hero, FeaturedCollection, Categories, FeaturedProducts,
                      Lookbook, BrandStory, Testimonials, Newsletter, InstagramGallery
  ui/                 ProductCard, QuickView, MagneticButton, Reveal,
                      Marquee, Preloader, Cursor, SmartImage
  providers/          SmoothScroll (Lenis)
context/              CartContext (carrito, wishlist, quick view)
lib/                  data.ts (contenido e imágenes), types.ts, utils.ts
```

## Reemplazar imágenes y contenido

**Todo el contenido vive en `lib/data.ts`**: productos, precios, categorías, lookbook, testimonios y URLs de imágenes (placeholders de Unsplash). Cambia solo ese archivo para usar fotografía propia. Si usas otro dominio de imágenes, agrégalo en `next.config.mjs` → `images.remotePatterns`.

## Detalles premium incluidos

- Preloader de cortina con wordmark
- Cursor magnético con `mix-blend-difference` (solo desktop)
- Botones magnéticos que siguen al cursor
- Scroll suave con inercia (Lenis) — respeta `prefers-reduced-motion`
- Parallax en hero, lookbook e historia de marca
- Headline del hero revelado línea por línea
- Swap de imagen + barra "Agregar al carrito" al hover en productos
- Filtros de producto con layout animado (`layout` de Framer Motion)
- Carrito lateral con cantidades, subtotal y animaciones de entrada/salida
- Quick View con selección de talla y color
- Skeleton shimmer mientras cargan las imágenes (`SmartImage`)
- Marquee editorial, grano fotográfico global, wordmark gigante en footer
- Navbar transparente → sólida con blur al hacer scroll
- Newsletter con estado de carga y confirmación
- Accesibilidad: roles ARIA, focus visible, cierre con Escape, `prefers-reduced-motion`

## Conectar el checkout / newsletter

- `CartDrawer.tsx` → botón "Finalizar compra" (conecta Stripe/Shopify).
- `Newsletter.tsx` → el `setTimeout` simula la API; sustituye por tu proveedor.
