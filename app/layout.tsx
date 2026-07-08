import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VRTX — Ropa urbana premium | FW26",
  description:
    "VRTX es una casa de streetwear contemporáneo. Piezas esenciales de construcción superior, producidas en ediciones limitadas. Envíos a todo México.",
  keywords: ["streetwear", "ropa urbana", "moda", "VRTX", "premium"],
  openGraph: {
    title: "VRTX — Ropa urbana premium",
    description:
      "Piezas esenciales de construcción superior, en ediciones limitadas.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${archivo.variable} ${inter.variable}`}>
      <body className="noise">
        <CartProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <Cursor />
        </CartProvider>
      </body>
    </html>
  );
}
