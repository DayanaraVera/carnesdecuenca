import { MapPin, ShieldCheck, Truck } from "lucide-react";
import hero from "@/assets/hero-carnes.jpg";
import { Button } from "@/components/ui/button";
import { CuencaSkyline } from "./CuencaSkyline";
import { QuoteButton } from "./QuoteButton";

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24">
      <img
        src={hero}
        alt="Cortes de res marmoleados sobre piedra"
        width={1920}
        height={1088}
        fetchPriority="high"
        className="animate-slow-zoom absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div className="bg-gradient-hero absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/65 md:hidden" />
      <div className="bg-fade-bottom absolute inset-x-0 bottom-0 -z-10 h-40" />

      <div className="mx-auto w-full max-w-7xl px-4 pb-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up flex items-center gap-3 text-primary-glow">
            <span className="h-px w-10 bg-primary-glow" />
            Carnicería artesanal · Cuenca
          </p>

          <h1 className="font-display animate-fade-up mt-6 text-5xl [animation-delay:120ms] sm:text-7xl lg:text-8xl">
            Las Mejores Carnes <span className="text-primary-glow">de Cuenca</span>
          </h1>

          <p className="animate-fade-up mt-6 font-serif text-3xl italic text-foreground/90 [animation-delay:240ms] sm:text-4xl">
            “Del campo a tu mesa”
          </p>

          <p className="animate-fade-up mt-6 text-lg font-bold text-foreground [animation-delay:320ms]">
            ¡Calidad, frescura y sabor en cada corte!
          </p>
          <p className="animate-fade-up mt-3 max-w-xl text-base leading-relaxed text-muted-foreground [animation-delay:400ms] sm:text-lg">
            Te ofrecemos carnes seleccionadas y frescas, con atención amable, para que prepares tus
            comidas favoritas con total confianza y sabor en cada corte.
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:500ms] sm:flex-row">
            <QuoteButton />
            <Button asChild variant="heroOutline" size="xl">
              <a href="#productos">Ver productos</a>
            </Button>
          </div>

          <ul className="animate-fade-up mt-12 grid grid-cols-1 gap-4 text-sm text-muted-foreground [animation-delay:620ms] sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary-glow" /> Productos del día
            </li>
            <li className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary-glow" /> Entregas en Cuenca
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary-glow" /> Orgullo cuencano
            </li>
          </ul>
        </div>
      </div>

      <CuencaSkyline className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36" />
    </section>
  );
}
