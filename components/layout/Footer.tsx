import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const COLUMNS = [
  {
    title: "Tienda",
    links: ["Hombre", "Mujer", "Accesorios", "Sneakers", "Últimas piezas"],
  },
  {
    title: "Ayuda",
    links: ["Envíos", "Devoluciones", "Guía de tallas", "Contacto"],
  },
  {
    title: "Compañía",
    links: ["Historia", "Sustentabilidad", "Prensa", "Carreras"],
  },
];

/** Footer premium con wordmark gigante y columnas editoriales. */
export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <p className="max-w-xs text-sm leading-relaxed text-smoke">
                VRTX es una casa de streetwear contemporáneo con base en la
                Ciudad de México. Piezas esenciales, construcción superior,
                ediciones limitadas.
              </p>
              <div className="mt-8 flex gap-6">
                {["Instagram", "TikTok", "X"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="group flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-smoke transition-colors hover:text-cream"
                  >
                    {social}
                    <ArrowUpRight
                      size={12}
                      className="transition-transform duration-500 ease-luxe group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>

            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="mb-5 text-[10px] uppercase tracking-[0.3em] text-smoke">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="link-underline text-sm text-cream/80 transition-colors hover:text-cream"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </Reveal>

        <div
          className="mt-20 select-none overflow-hidden text-center font-display font-bold leading-none text-cream/[0.06]"
          aria-hidden
        >
          <span className="text-[26vw] tracking-tight">VRTX</span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-[10px] uppercase tracking-[0.25em] text-smoke md:flex-row">
          <p>© 2026 VRTX Studio · Ciudad de México</p>
          <div className="flex gap-8">
            <a href="#" className="transition-colors hover:text-cream">Privacidad</a>
            <a href="#" className="transition-colors hover:text-cream">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
