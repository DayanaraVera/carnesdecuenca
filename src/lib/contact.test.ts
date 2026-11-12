import { describe, expect, it } from "vitest";
import { WHATSAPP_NUMBER, whatsappLink } from "./contact";

describe("whatsappLink", () => {
  it("sends every quote button to the business WhatsApp chat", () => {
    expect(whatsappLink()).toMatch(new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}\\?text=`));
  });

  it("pre-fills the quote message so the customer can send it right away", () => {
    const url = new URL(whatsappLink("Hola, quiero cotizar Cortes de Res"));
    expect(url.searchParams.get("text")).toBe("Hola, quiero cotizar Cortes de Res");
  });
});
