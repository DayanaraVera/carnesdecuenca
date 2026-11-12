import { createFileRoute } from "@tanstack/react-router";
import { Authority } from "@/components/landing/Authority";
import { Catalog } from "@/components/landing/Catalog";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { Trust } from "@/components/landing/Trust";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Las Mejores Carnes de Cuenca | Del campo a tu mesa" },
      {
        name: "description",
        content:
          "Carnes de res, cerdo y paquetes para asados en Cuenca, Ecuador. Calidad, frescura y atención amable. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Las Mejores Carnes de Cuenca | Del campo a tu mesa" },
      {
        property: "og:description",
        content: "¡Calidad, frescura y sabor en cada corte! Cotiza tus carnes por WhatsApp en Cuenca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <Authority />
      <Catalog />
      <Trust />
      <Faq />
    </main>
  );
}
