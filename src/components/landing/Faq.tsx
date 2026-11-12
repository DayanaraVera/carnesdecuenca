import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BUSINESS_HOURS } from "@/lib/contact";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "¿La carne es fresca?",
    a: "Sí, nos preocupamos por ofrecer productos del día 100% frescos para tu mesa.",
  },
  {
    q: "¿Qué tipos de carne y cortes tienen?",
    a: "Ofrecemos una gran variedad de cortes de res, cerdo y paquetes especiales para diferentes recetas.",
  },
  {
    q: "¿Cuánto cuestan?",
    a: "Puedes cotizar de forma inmediata y personalizada haciendo clic en nuestros botones de contacto directo.",
  },
  {
    q: "¿Hacen entregas a domicilio?",
    a: "Sí, realizamos entregas rápidas y seguras en zonas de Cuenca.",
  },
];

export function Faq() {
  return (
    <section id="preguntas" className="edge-from-dark bg-bone py-20 text-bone-foreground sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
        <Reveal>
          <p className="eyebrow text-primary">Preguntas frecuentes</p>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl">Resolvemos tus dudas</h2>
          <p className="mt-6 max-w-sm text-bone-muted">
            ¿No encuentras lo que buscas? Escríbenos y te respondemos al momento.
          </p>
          <QuoteButton variant="ink" label="Consultar por WhatsApp" className="mt-8" />
        </Reveal>

        <Reveal delay={140}>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-bone-border">
                <AccordionTrigger className="py-6 text-lg font-bold hover:no-underline hover:text-primary [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-bone-muted">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
            <AccordionItem value="item-horarios" className="border-bone-border">
              <AccordionTrigger className="py-6 text-lg font-bold hover:no-underline hover:text-primary [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                ¿Cuáles son sus horarios y formas de pago?
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-bone-muted">
                <p>Aceptamos transferencias, efectivo y pagos digitales.</p>
                <ul className="mt-3 space-y-1">
                  {BUSINESS_HOURS.map((h) => (
                    <li key={h.days}>
                      <span className="font-bold text-bone-foreground">{h.days}:</span> {h.hours}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
