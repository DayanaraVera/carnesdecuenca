import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad | Las Mejores Carnes de Cuenca" },
      { name: "description", content: "Cómo tratamos los datos que nos compartes al cotizar y comprar." },
      { property: "og:title", content: "Política de privacidad | Las Mejores Carnes de Cuenca" },
      { property: "og:description", content: "Cómo tratamos los datos que nos compartes al cotizar y comprar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacidad,
});

function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        En Las Mejores Carnes de Cuenca respetamos tu privacidad. Esta política explica qué datos
        recopilamos cuando nos contactas y cómo los usamos.
      </p>
      <h2>Datos que recopilamos</h2>
      <p>
        Al escribirnos por WhatsApp o redes sociales recibimos tu nombre, número de teléfono y, si
        solicitas entrega a domicilio, tu dirección.
      </p>
      <h2>Para qué los usamos</h2>
      <p>
        Únicamente para responder tus cotizaciones, gestionar tus pedidos y coordinar entregas. No
        vendemos ni compartimos tus datos con terceros.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Puedes solicitar en cualquier momento que actualicemos o eliminemos tus datos escribiéndonos
        por nuestros canales de contacto, conforme a la Ley Orgánica de Protección de Datos
        Personales del Ecuador.
      </p>
    </LegalPage>
  );
}
