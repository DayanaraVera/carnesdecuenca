import { Beef, HeartHandshake, Leaf, MapPin, Sparkles, X } from "lucide-react";

const PROBLEMS = [
  "Desconfianza sobre la calidad y la frescura de la carne.",
  "Mal trato o atención poco cordial en el punto de venta.",
  "Poca variedad de cortes para preparar distintas recetas.",
];

const SOLUTIONS = [
  { icon: Sparkles, title: "Calidad", text: "Carnes seleccionadas para comidas deliciosas." },
  { icon: Leaf, title: "Frescura", text: "Productos siempre frescos para tu mesa." },
  { icon: HeartHandshake, title: "Buena atención", text: "Trato amable y cordial a cada cliente." },
  { icon: Beef, title: "Variedad", text: "Cortes ideales para diferentes recetas y platos favoritos." },
];

export function Authority() {
  return (
    <section id="nosotros" className="bg-bone py-20 text-bone-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow text-primary">Por qué elegirnos</p>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl">
            Comprar carne no debería generarte dudas
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Problems */}
          <div className="flex flex-col rounded-xl border border-bone-border p-6 sm:p-8">
            <p className="eyebrow text-bone-muted">Lo que nos cuentan</p>
            <ul className="mt-6 space-y-5">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bone-border text-bone-muted">
                    <X className="h-4 w-4" />
                  </span>
                  <span className="text-base leading-relaxed text-bone-muted line-through decoration-primary/50 decoration-2">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-10 border-t border-bone-border pt-6 font-serif text-2xl italic lg:mt-auto">
              Con nosotros, eso queda atrás.{" "}
              <span className="text-primary">Así lo resolvemos →</span>
            </p>
          </div>

          {/* Solutions */}
          <div>
            <p className="eyebrow text-primary">Nuestra solución</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {SOLUTIONS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="group rounded-xl bg-background p-6 text-foreground shadow-paper transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-red text-primary-foreground shadow-red transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-4 rounded-xl border-l-4 border-primary bg-bone-foreground/5 p-6">
              <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
              <p className="leading-relaxed">
                <span className="font-bold">Identidad cuencana.</span>{" "}
                <span className="font-serif text-lg italic">
                  Compromiso real bajo un concepto local, desde Cuenca para tu familia.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
