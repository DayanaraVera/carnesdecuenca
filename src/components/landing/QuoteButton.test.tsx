import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { COTIZADOR_URL, QuoteButton } from "@/components/landing/QuoteButton";

describe("QuoteButton", () => {
  it("opens the quote tool in a new tab instead of WhatsApp", () => {
    render(<QuoteButton label="Cotizar" />);

    const link = screen.getByRole("link", { name: "Cotizar" });

    expect(link).toHaveAttribute("href", COTIZADOR_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.getAttribute("rel")).toContain("noreferrer");
    expect(link.getAttribute("href")).not.toContain("wa.me");
  });

  it("keeps accepting a message prop from older callers without changing the link", () => {
    render(<QuoteButton message="¡Hola! Quisiera cotizar: Cortes de Res." />);

    expect(screen.getByRole("link", { name: /Cotizar Productos/ })).toHaveAttribute(
      "href",
      "https://cotizadorcarnes.lovable.app",
    );
  });
});
