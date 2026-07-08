"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import Image from "next/image";
import { INSTAGRAM } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

/** Galería de Instagram con hover de icono y stagger. */
export default function InstagramGallery() {
  return (
    <section className="border-t border-line py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-[11px] uppercase tracking-[0.35em] text-smoke">
              @vrtx.studio en Instagram
            </h2>
            <a
              href="#"
              className="link-underline text-[11px] uppercase tracking-[0.25em] text-cream/70 hover:text-cream"
            >
              Síguenos
            </a>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {INSTAGRAM.map((src, i) => (
            <motion.a
              key={src}
              href="#"
              aria-label={`Ver publicación ${i + 1} en Instagram`}
              className="group relative aspect-square overflow-hidden bg-elevated"
              variants={{
                hidden: { opacity: 0, scale: 0.94 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <Image
                src={src}
                alt={`Publicación de Instagram ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100">
                <Instagram size={20} strokeWidth={1.5} className="text-cream" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
