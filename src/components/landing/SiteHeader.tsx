import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoAsset from "@/assets/logo-res-cuenca.png.asset.json";
import { cn } from "@/lib/utils";
import { QuoteButton } from "./QuoteButton";

const NAV = [
  { hash: "nosotros", label: "Nosotros" },
  { hash: "productos", label: "Productos" },
  { hash: "confianza", label: "Clientes" },
  { hash: "preguntas", label: "Preguntas" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 py-2 backdrop-blur-md"
          : "bg-transparent py-4",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Logo Las Mejores Carnes de Cuenca" width={44} height={44} className="h-11 w-11" />
          <span className="hidden leading-tight sm:block">
            <span className="font-display block text-lg">Las Mejores Carnes</span>
            <span className="eyebrow block text-[0.6rem] text-primary-glow">de Cuenca</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <QuoteButton size="default" label="Cotizar" className="h-10 px-4 text-xs sm:px-5" />
      </div>
    </header>
  );
}
