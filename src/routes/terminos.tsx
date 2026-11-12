import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones | Las Mejores Carnes de Cuenca" },
      { name: "description", content: "Condiciones de cotización, pedidos, pagos y entregas en Cuenca." },
      { property: "og:title", content: "Términos y condiciones | Las Mejores Carnes de Cuenca" },
      { property: "og:description", content: "Condiciones de cotización, pedidos, pagos y entregas en Cuenca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terminos,
});

function Terminos() {
  return (
    <LegalPage title="Términos y condiciones">
      <h2>Cotizaciones y precios</h2>
      <p>
        Los precios se confirman al momento de cotizar por WhatsApp y pueden variar según el peso
        final del producto y la disponibilidad del día.
      </p>
      <h2>Pedidos y pagos</h2>
      <p>
        Un pedido se considera confirmado una vez acordado el detalle y la forma de pago.
        Aceptamos transferencias, efectivo y pagos digitales.
      </p>
      <h2>Entregas</h2>
      <p>
        Realizamos entregas en zonas de Cuenca. Los tiempos y costos de entrega se informan al
        confirmar el pedido.
      </p>
      <h2>Calidad</h2>
      <p>
        Si tienes cualquier inconveniente con la calidad de un producto, comunícate con nosotros el
        mismo día de la entrega para darte una solución.
      </p>
    </LegalPage>
  );
}
