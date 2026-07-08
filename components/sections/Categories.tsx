"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CATEGORIES } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

/** Categorías con imágenes grandes, zoom al hover y overlay editorial. */
export default function Categories() {
  return (
    <section id="categorias" className="bg-surface py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
            02 — Explora
          </p>
          <h2 className="mb-14 font-display text-4xl font-bold uppercase tracking-tight text-cream md:text-6xl">
            Categorías
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.08}>
              <motion.a
                href="#productos"
                className="group relative block overflow-hidden bg-elevated"
                whileHover="hover"
              >
                <div className="relative aspect-[3/4] lg:aspect-[2/3]">
                  <Image
                    src={cat.image}
                    alt={`Categoría ${cat.label}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
                  />
                  {/* Overlay que se intensifica al hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent transition-opacity duration-700" />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/25" />
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-cream">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/60">
                      {cat.count}
                    </p>
                  </div>
                  <motion.span
                    variants={{ hover: { rotate: 45 } }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-10 w-10 items-center justify-center border border-cream/30 text-cream backdrop-blur-sm"
                  >
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </motion.span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
