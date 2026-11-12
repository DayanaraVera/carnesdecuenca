import { Quote, Star } from "lucide-react";
import logoAsset from "@/assets/logo-res-cuenca.png.asset.json";
import { Reveal } from "./Reveal";

const STATS = [
  { value: "+15", label: "años en el mercado local" },
  { value: "100%", label: "productos frescos del día" },
  { value: "+1.000", label: "familias cuencanas atendidas" },
];

const TESTIMONIALS = [
  {
    quote: "La carne siempre llega fresquita y el trato es de lo mejor. Ya no compro en otro lado.",
    name: "María Fernanda G.",
    role: "Clienta frecuente · El Vergel",
  },
  {
    quote: "Pedí un paquete para el asado de cumpleaños y todos quedaron felices. ¡Súper recomendado!",
    name: "Juan Carlos P.",
    role: "Cliente feliz · Totoracocha",
  },
  {
    quote: "Me asesoraron con el corte ideal para mi seco de chivo. Atención amable y rápida.",
    name: "Diana M.",
    role: "Clienta frecuente · San Sebastián",
  },
];

export function Trust() {
  return (
    <section id="confianza" className="edge-from-dark relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          <Reveal from="scale" className="mx-auto flex flex-col items-center text-center lg:mx-0">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/25 blur-3xl" />
              <img
                src={logoAsset.url}
                alt="Logotipo oficial: cabeza de res con las cúpulas de Cuenca"
                width={512}
                height={512}
                loading="lazy"
                className="relative h-48 w-48 sm:h-56 sm:w-56"
              />
            </div>
            <p className="font-serif mt-4 text-xl italic text-muted-foreground">Hecho en Cuenca</p>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow text-primary-glow">Confianza que se prueba</p>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl">
              Las familias de Cuenca nos eligen
            </h2>
            <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 110} className="border-l-2 border-primary pl-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-5xl text-foreground">{s.value}</dd>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </Reveal>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 110} className="h-full">
              <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/50">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-primary-glow" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-7 w-7 text-primary/40" />
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-xl leading-snug text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
