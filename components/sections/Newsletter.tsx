"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";

type Status = "idle" | "loading" | "success";

/** Newsletter con estados de carga y confirmación animada. */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status !== "idle" || !email) return;
    setStatus("loading");
    // Simulación de API — conecta aquí tu proveedor (Klaviyo, Mailchimp…)
    setTimeout(() => setStatus("success"), 1400);
  };

  return (
    <section className="py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-smoke">
            07 — Acceso anticipado
          </p>
          <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-cream md:text-6xl">
            Entérate antes
            <br />
            que nadie
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-smoke">
            Los drops se agotan en horas. Suscríbete y recibe acceso 24 horas
            antes del lanzamiento público.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-12 flex max-w-md items-center justify-center gap-3 border border-cream/30 px-6 py-5"
              >
                <Check size={16} className="text-cream" />
                <p className="text-[11px] uppercase tracking-[0.25em] text-cream">
                  Listo. Revisa tu correo.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={{ opacity: 0, y: -12 }}
                onSubmit={handleSubmit}
                className="mx-auto mt-12 flex max-w-md border-b border-line transition-colors duration-500 focus-within:border-cream"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full bg-transparent py-4 text-sm text-cream placeholder:text-smoke/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group flex items-center gap-2 px-4 text-[11px] uppercase tracking-[0.25em] text-cream disabled:opacity-60"
                  aria-label="Suscribirme"
                >
                  {status === "loading" ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      Suscribirme
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
