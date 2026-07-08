"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Menú móvil a pantalla completa con stagger en los enlaces. */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-16 md:hidden"
        >
          <nav aria-label="Menú principal">
            <ul className="space-y-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between border-b border-line py-4"
                  >
                    <span className="font-display text-4xl font-bold uppercase tracking-tight text-cream">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="text-smoke transition-transform duration-500 ease-luxe group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cream"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 text-[10px] uppercase tracking-[0.3em] text-smoke"
          >
            FW26 — Envíos a todo México
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
