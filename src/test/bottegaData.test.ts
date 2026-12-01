import { describe, expect, it } from "vitest";
import {
  formatPrezzoBottega,
  getWhatsAppPrenotazioneUrl,
  ORARI_BOTTEGA,
  prodottiBottega,
} from "@/data/bottegaData";

describe("catalogo Bottega", () => {
  it("contiene quattro panettoni e due altri lievitati con slug unici", () => {
    expect(prodottiBottega.filter((p) => p.categoria === "panettoni")).toHaveLength(4);
    expect(prodottiBottega.filter((p) => p.categoria === "altri-lievitati")).toHaveLength(2);
    expect(new Set(prodottiBottega.map((p) => p.slug)).size).toBe(prodottiBottega.length);
  });

  it("mantiene ogni prodotto completo dei dati necessari alla scheda e al dettaglio", () => {
    for (const prodotto of prodottiBottega) {
      expect(prodotto.id).toBeTruthy();
      expect(prodotto.descrizioneCompleta).toBeTruthy();
      expect(prodotto.ingredienti.length).toBeGreaterThan(0);
      expect(prodotto.allergeni.length).toBeGreaterThan(0);
      expect(prodotto.peso).toBeTruthy();
      expect(prodotto.prezzo).toBeGreaterThan(0);
      expect(prodotto.immagine).toBeTruthy();
      expect(typeof prodotto.disponibile).toBe("boolean");
    }
  });

  it("precompila WhatsApp con il nome del prodotto scelto", () => {
    const url = getWhatsAppPrenotazioneUrl(prodottiBottega[0]);
    expect(url).toContain("https://wa.me/393406264069?text=");
    expect(decodeURIComponent(url)).toContain("vorrei prenotare Panettone Classico alla Bottega");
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
