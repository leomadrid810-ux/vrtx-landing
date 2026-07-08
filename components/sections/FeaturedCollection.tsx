"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";

/** Grid destacado con stagger al entrar en viewport. */
export default function FeaturedCollection() {
  return (
    <section id="coleccion" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <Reveal>
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
              01 — Selección
            </p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-cream md:text-6xl">
              Colección
              <br />
              destacada
            </h2>
          </div>
          <a
            href="#productos"
            className="link-underline hidden items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-cream/70 hover:text-cream md:flex"
          >
            Ver todo <ArrowUpRight size={14} />
          </a>
        </div>
      </Reveal>

      <motion.div
        className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {FEATURED.map((product) => (
          <motion.div
            key={product.id}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
