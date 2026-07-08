"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

/** Testimonios en carrusel con autoplay pausable y transición editorial. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
    []
  );
  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, paused]);

  const current = TESTIMONIALS[index];

  return (
    <section
      className="border-y border-line bg-surface py-28 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="mb-12 text-[11px] uppercase tracking-[0.35em] text-smoke">
            06 — Lo que dicen
          </p>
        </Reveal>

        <div className="relative min-h-[220px] md:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display text-xl font-medium leading-snug text-cream md:text-3xl">
                “{current.quote}”
              </p>
              <footer className="mt-8 text-[11px] uppercase tracking-[0.25em] text-smoke">
                {current.author} — {current.role}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-cream"
            aria-label="Testimonio anterior"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
          </button>
          <div className="flex gap-2" aria-hidden>
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1 transition-all duration-500 ease-luxe",
                  i === index ? "w-8 bg-cream" : "w-3 bg-line"
                )}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="flex h-11 w-11 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-cream"
            aria-label="Siguiente testimonio"
          >
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
