"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  ariaLabel?: string;
}

/** Botón magnético: se inclina sutilmente hacia el cursor. */
export default function MagneticButton({
  children,
  className,
  onClick,
  variant = "solid",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-8 py-4 text-[11px] font-medium uppercase tracking-[0.25em] transition-colors duration-500",
        variant === "solid" &&
          "bg-cream text-ink hover:bg-ink hover:text-cream border border-cream",
        variant === "outline" &&
          "border border-line text-cream hover:border-cream",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
