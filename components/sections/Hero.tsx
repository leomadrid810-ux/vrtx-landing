"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { HERO_IMAGE } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Hero con parallax de fondo, headline por líneas y indicador de scroll. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = ["Vestir la", "ciudad es", "un oficio."];

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh items-end overflow-hidden"
      aria-label="Portada"
    >
      {/* Fondo con parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Editorial VRTX temporada FW26"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
        <div className="absolute inset-0 bg-ink/25" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7, ease: EASE }}
          className="mb-6 text-[11px] uppercase tracking-[0.35em] text-cream/70"
        >
          Colección FW26 — Disponible ahora
        </motion.p>

        <h1 className="font-display text-[15vw] font-bold uppercase leading-[0.9] tracking-tight text-cream md:text-[9vw]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 1.8 + i * 0.12, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.3, ease: EASE }}
            className="max-w-md text-base leading-relaxed text-cream/70"
          >
            Piezas esenciales de construcción superior, diseñadas en la Ciudad
            de México y producidas en ediciones limitadas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.45, ease: EASE }}
          >
            <MagneticButton
              onClick={() =>
                document.querySelector("#coleccion")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Comprar ahora
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-10 w-px bg-gradient-to-b from-transparent via-cream/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
