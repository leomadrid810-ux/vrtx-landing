"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { STORY_IMAGES } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

const STATS = [
  { value: "2019", label: "Fundación" },
  { value: "100%", label: "Producción local" },
  { value: "48h", label: "De taller a tu puerta" },
];

/** Historia de la marca: texto e imágenes alternadas con parallax sutil. */
export default function BrandStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section id="historia" ref={ref} className="overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
                05 — La casa
              </p>
              <h2 className="font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-cream md:text-5xl">
                Nacimos en el taller,
                <br />
                no en la pasarela.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-smoke">
                VRTX comenzó en 2019 en un taller de 40 m² en la colonia
                Doctores. Sin inversionistas, sin temporadas infladas: solo la
                obsesión por hacer bien una prenda. Cada pieza pasa por manos
                de patronistas con décadas de oficio antes de producirse en
                ediciones que nunca se repiten.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="mt-12 grid grid-cols-3 gap-8 border-t border-line pt-8">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="order-2 mt-2 text-[10px] uppercase tracking-[0.2em] text-smoke">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-3xl font-bold text-cream">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="relative">
            <motion.div style={{ y: y1 }} className="relative aspect-[3/4] w-4/5 overflow-hidden bg-elevated">
              <Image
                src={STORY_IMAGES.atelier}
                alt="El taller de VRTX en la colonia Doctores"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              style={{ y: y2 }}
              className="absolute -bottom-12 right-0 aspect-square w-1/2 overflow-hidden border-8 border-ink bg-elevated"
            >
              <Image
                src={STORY_IMAGES.detail}
                alt="Detalle de confección VRTX"
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
