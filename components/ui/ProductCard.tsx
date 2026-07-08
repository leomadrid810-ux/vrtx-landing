"use client";

import { motion } from "framer-motion";
import { Check, Eye, Heart, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";
import { cn, formatMXN } from "@/lib/utils";

const TAG_STYLES: Record<string, string> = {
  NEW: "bg-cream text-ink",
  LIMITED: "bg-ink text-cream border border-cream/40",
  "BEST SELLER": "bg-elevated text-cream border border-line",
};

/**
 * Card de producto: swap de imagen al hover, acciones flotantes
 * (wishlist / quick view), tallas visibles al hover y feedback al agregar.
 */
export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, setQuickView } = useCart();
  const [added, setAdded] = useState(false);
  const wished = wishlist.includes(product.id);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-elevated">
        {/* Imagen principal + imagen alternativa al hover */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-[opacity,transform] duration-700 ease-luxe group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <Image
          src={product.hoverImage}
          alt={`${product.name} — vista alternativa`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="scale-[1.06] object-cover opacity-0 transition-[opacity,transform] duration-700 ease-luxe group-hover:scale-100 group-hover:opacity-100"
        />

        {product.tag && (
          <span
            className={cn(
              "absolute left-4 top-4 z-10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em]",
              TAG_STYLES[product.tag]
            )}
          >
            {product.tag}
          </span>
        )}

        {/* Acciones flotantes */}
        <div className="absolute right-4 top-4 z-10 flex flex-col gap-2 opacity-0 transition-all duration-500 ease-luxe group-hover:opacity-100 max-lg:opacity-100">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleWishlist(product.id)}
            className={cn(
              "flex h-9 w-9 items-center justify-center border backdrop-blur-md transition-colors duration-300",
              wished
                ? "border-cream bg-cream text-ink"
                : "border-line bg-ink/60 text-cream hover:border-cream"
            )}
            aria-label={wished ? "Quitar de favoritos" : "Agregar a favoritos"}
            aria-pressed={wished}
          >
            <Heart size={14} strokeWidth={1.5} fill={wished ? "currentColor" : "none"} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setQuickView(product)}
            className="flex h-9 w-9 items-center justify-center border border-line bg-ink/60 text-cream backdrop-blur-md transition-colors duration-300 hover:border-cream"
            aria-label={`Vista rápida de ${product.name}`}
          >
            <Eye size={14} strokeWidth={1.5} />
          </motion.button>
        </div>

        {/* Barra inferior: agregar al carrito */}
        <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full transition-transform duration-500 ease-luxe group-hover:translate-y-0">
          <button
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 bg-cream/95 py-3.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink backdrop-blur transition-colors hover:bg-cream"
          >
            {added ? (
              <>
                <Check size={13} /> Agregado
              </>
            ) : (
              <>
                <Plus size={13} /> Agregar al carrito
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-smoke">
            {product.category}
          </p>
          <h3 className="mt-1.5 text-sm text-cream">{product.name}</h3>
          <div className="mt-2.5 flex gap-1.5" aria-label="Colores disponibles">
            {product.colors.map((color) => (
              <span
                key={color}
                className="h-3 w-3 rounded-full border border-line"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-cream/90">{formatMXN(product.price)}</p>
      </div>

      <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-smoke">
        {product.sizes.join(" · ")}
      </p>
    </article>
  );
}
