"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { LOOKBOOK } from "@/lib/data";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

function Shot({
  image,
  caption,
  season,
  span,
  index,
}: (typeof LOOKBOOK)[number] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Parallax interno: la imagen se desplaza dentro de su marco
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <Reveal delay={(index % 2) * 0.1} className={cn(span && "md:col-span-2")}>
      <figure ref={ref} className="group relative overflow-hidden bg-elevated">
        <div className={cn("relative", span ? "aspect-[16/9]" : "aspect-[3/4]")}>
          <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
            <Image
              src={image}
              alt={caption}
              fill
              sizes={span ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
              className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.03]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        </div>
        <figcaption className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 opacity-0 transition-all duration-700 ease-luxe group-hover:opacity-100">
          <span className="text-xs uppercase tracking-[0.25em] text-cream">{caption}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-cream/60">{season}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

/** Lookbook editorial tipo revista con parallax por pieza. */
export default function Lookbook() {
  return (
    <section id="lookbook" className="bg-surface py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
                04 — Editorial
              </p>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-cream md:text-6xl">
                Lookbook FW26
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-smoke">
              Cuatro siluetas fotografiadas en la Ciudad de México. Una
              investigación sobre estructura, capa y movimiento.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LOOKBOOK.map((shot, i) => (
            <Shot key={shot.id} {...shot} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
