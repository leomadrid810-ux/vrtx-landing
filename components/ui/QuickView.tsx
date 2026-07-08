"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { cn, formatMXN } from "@/lib/utils";
import MagneticButton from "./MagneticButton";

/** Modal de vista rápida con selección de talla y color. */
export default function QuickView() {
  const { quickView, setQuickView, addToCart } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  useEffect(() => {
    if (quickView) {
      setSize(quickView.sizes[0]);
      setColor(quickView.colors[0]);
    }
  }, [quickView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuickView(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setQuickView]);

  return (
    <AnimatePresence>
      {quickView && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
          onClick={() => setQuickView(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista rápida: ${quickView.name}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-3xl overflow-hidden border border-line bg-surface md:grid-cols-2"
          >
            <div className="relative aspect-[3/4] max-md:hidden">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 768px) 0px, 384px"
                className="object-cover"
              />
            </div>

            <div className="relative flex flex-col justify-between p-8">
              <button
                onClick={() => setQuickView(null)}
                className="absolute right-5 top-5 p-1 text-smoke transition-colors hover:text-cream"
                aria-label="Cerrar vista rápida"
              >
                <X size={18} strokeWidth={1.5} />
              </button>

              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-smoke">
                  {quickView.category}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-cream">
                  {quickView.name}
                </h3>
                <p className="mt-2 text-lg text-cream/90">
                  {formatMXN(quickView.price)}
                </p>

                <div className="mt-8">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Color
                  </p>
                  <div className="flex gap-2.5">
                    {quickView.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={cn(
                          "h-7 w-7 rounded-full border-2 transition-all duration-300",
                          color === c ? "border-cream scale-110" : "border-line"
                        )}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                        aria-pressed={color === c}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Talla
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickView.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={cn(
                          "min-w-11 border px-3 py-2 text-xs transition-all duration-300",
                          size === s
                            ? "border-cream bg-cream text-ink"
                            : "border-line text-cream hover:border-cream/50"
                        )}
                        aria-pressed={size === s}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <MagneticButton
                className="mt-10 w-full"
                onClick={() => {
                  addToCart(quickView, size ?? undefined, color ?? undefined);
                  setQuickView(null);
                }}
              >
                Agregar al carrito
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
