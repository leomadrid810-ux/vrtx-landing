"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";

/** Carrito lateral (drawer) con estado real, cantidades y total. */
export default function CartDrawer() {
  const { cartOpen, setCartOpen, items, removeFromCart, updateQty, total } =
    useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col border-l border-line bg-surface"
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
          >
            <header className="flex items-center justify-between border-b border-line px-7 py-6">
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-cream">
                Carrito · {items.length}
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 text-smoke transition-colors hover:text-cream"
                aria-label="Cerrar carrito"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-7">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag size={32} strokeWidth={1} className="text-smoke" />
                  <p className="text-sm text-smoke">Tu carrito está vacío.</p>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={`${item.product.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="flex gap-5 py-6"
                      >
                        <div className="relative h-28 w-20 flex-shrink-0 overflow-hidden bg-elevated">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between py-1">
                          <div>
                            <p className="text-sm text-cream">{item.product.name}</p>
                            <p className="mt-1 text-xs text-smoke">
                              Talla {item.size}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 border border-line px-2 py-1">
                              <button
                                onClick={() => updateQty(item.product.id, item.size, item.qty - 1)}
                                className="text-smoke hover:text-cream"
                                aria-label="Reducir cantidad"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-4 text-center text-xs">{item.qty}</span>
                              <button
                                onClick={() => updateQty(item.product.id, item.size, item.qty + 1)}
                                className="text-smoke hover:text-cream"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <p className="text-sm text-cream">
                              {formatMXN(item.product.price * item.qty)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.size)}
                          className="self-start p-1 text-smoke transition-colors hover:text-cream"
                          aria-label={`Eliminar ${item.product.name}`}
                        >
                          <X size={14} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-line px-7 py-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-smoke">
                    Subtotal
                  </span>
                  <span className="font-display text-xl text-cream">
                    {formatMXN(total)}
                  </span>
                </div>
                <MagneticButton className="w-full">
                  Finalizar compra
                </MagneticButton>
                <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-smoke">
                  Envío e impuestos calculados al pagar
                </p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
