const ITEMS = [
  "Envío gratis desde $1,500 MXN",
  "Producción en ediciones limitadas",
  "Hecho en México",
  "Devoluciones en 30 días",
];

/** Cinta de texto en movimiento continuo, estilo editorial. */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-line bg-surface py-3" aria-hidden>
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...row, ...row].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] text-smoke"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-smoke/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
