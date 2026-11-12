import { ArrowUpRight } from "lucide-react";
import res from "@/assets/cortes-res.jpg";
import cerdo from "@/assets/cortes-cerdo.jpg";
import asado from "@/assets/paquetes-asado.jpg";
import { whatsappLink } from "@/lib/contact";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";

const PRODUCTS = [
  {
    image: res,
    title: "Cortes de Res",
    text: "Selección especial para parrilladas, estofados y el día a día.",
    hook: "Consulta precios por WhatsApp",
  },
  {
    image: cerdo,
    title: "Cortes de Cerdo",
    text: "Frescos, limpios y jugosos para tus platos favoritos.",
    hook: "Consulta precios por WhatsApp",
  },
  {
    image: asado,
    title: "Paquetes para Asados",
    text: "Opciones armadas para reuniones y eventos familiares. También otras carnes.",
    hook: "Paquetes personalizados",
  },
];

export function Catalog() {
  return (
    <section
      id="productos"
      className="grain edge-from-light bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-glow">Nuestro catálogo</p>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl">Cortes para cada receta</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Elige tu categoría y cotiza al instante. Te asesoramos sobre el corte ideal para tu plato.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 110} className="h-full">
              <a
                href={whatsappLink(`¡Hola! Quisiera cotizar: ${p.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="bg-gradient-card absolute inset-0" />
                  <span className="eyebrow absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 text-[0.65rem] text-primary-foreground">
                    {p.hook}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-3xl">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.text}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary-glow">
                    Cotizar ahora
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <QuoteButton label="Consultar por WhatsApp" />
        </Reveal>
      </div>
    </section>
  );
}
