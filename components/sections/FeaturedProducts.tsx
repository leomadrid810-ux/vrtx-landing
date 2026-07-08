"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { PRODUCTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";

const FILTERS = ["Todo", "Essentials", "Outerwear", "Bottoms", "Sneakers", "Accesorios"];

/** Grid completo de productos con filtro por categoría y layout animado. */
export default function FeaturedProducts() {
  const [filter, setFilter] = useState("Todo");
  const visible =
    filter === "Todo" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section id="productos" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <Reveal>
        <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
          03 — Piezas
        </p>
        <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-cream md:text-6xl">
          Productos
          <br />
          destacados
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mb-14 mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar productos">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-400",
                filter === f
                  ? "border-cream bg-cream text-ink"
                  : "border-line text-smoke hover:border-cream/40 hover:text-cream"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
