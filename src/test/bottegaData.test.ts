import { describe, expect, it } from "vitest";
import {
  formatPrezzoBottega,
  getWhatsAppPrenotazioneUrl,
  ORARI_BOTTEGA,
  prodottiBottega,
} from "@/data/bottegaData";

describe("catalogo Bottega", () => {
  it("contiene gli otto panettoni con slug unici e senza prezzi", () => {
    expect(prodottiBottega.filter((p) => p.categoria === "panettoni")).toHaveLength(8);
    expect(prodottiBottega.filter((p) => p.categoria === "altri-lievitati")).toHaveLength(0);
    expect(new Set(prodottiBottega.map((p) => p.slug)).size).toBe(prodottiBottega.length);
    expect(prodottiBottega.every((p) => p.prezzo === undefined)).toBe(true);
  });

  it("mantiene ogni prodotto con i dati necessari alla scheda", () => {
    for (const prodotto of prodottiBottega) {
      expect(prodotto.id).toBeTruthy();
      expect(prodotto.nome).toBeTruthy();
      expect(prodotto.descrizione).toBeTruthy();
      expect(prodotto.immagine).toBeTruthy();
      expect(typeof prodotto.disponibile).toBe("boolean");
    }
  });

  it("precompila WhatsApp con il nome del panettone scelto", () => {
    const url = getWhatsAppPrenotazioneUrl(prodottiBottega[0]);
    expect(url).toContain("https://wa.me/393406264069?text=");
    expect(decodeURIComponent(url)).toContain("Ciao carinostri, vorrei prenotare: Panettone classico.");
  });

  it("mostra i prezzi interi senza decimali superflui", () => {
    expect(formatPrezzoBottega(28)).toBe("€28");
    expect(formatPrezzoBottega(28.5)).toBe("€28,5");
  });

  it("riporta gli orari di ritiro corretti per sabato e domenica", () => {
    expect(ORARI_BOTTEGA).toEqual([
      { giorno: "Sabato", fasce: "10:00 – 13:00" },
      { giorno: "Domenica", fasce: "10:00 – 13:00 e 15:30 – 19:00" },
    ]);
  });
});
