export type CategoriaBottega = "panettoni" | "altri-lievitati";

export interface ProdottoBottega {
  id: string;
  slug: string;
  nome: string;
  categoria: CategoriaBottega;
  descrizione: string;
  // Campi facoltativi: compaiono sulla pagina solo quando sono compilati.
  ingredienti?: string[];
  allergeni?: string[];
  peso?: string;
  prezzo?: number;
  immagine: string;
  disponibile: boolean;
}

export const categorieBottega: { id: CategoriaBottega; label: string }[] = [
  { id: "panettoni", label: "Panettoni" },
  { id: "altri-lievitati", label: "Altri lievitati" },
];

export const BOTTEGA_WHATSAPP = "393406264069";
export const BOTTEGA_TELEFONO = "0422547305";
export const BOTTEGA_TELEFONO_LABEL = "0422 547305";
export const IMMAGINE_PLACEHOLDER_BOTTEGA = "/bottega/placeholder-lievitato.svg";

// Orari di ritiro in Bottega: modifica qui se cambiano.
export const ORARI_BOTTEGA: { giorno: string; fasce: string }[] = [
  { giorno: "Sabato", fasce: "10:00 – 13:00" },
  { giorno: "Domenica", fasce: "10:00 – 13:00 e 15:30 – 19:00" },
];

const panettone = (
  slug: string,
  nome: string,
  descrizione: string,
  peso?: string,
): ProdottoBottega => ({
  id: `panettone-${slug}`,
  slug: `panettone-${slug}`,
  nome,
  categoria: "panettoni",
  descrizione,
  peso,
  immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
  disponibile: true,
});

// Prodotti della Bottega. I prezzi non vengono mostrati: il cliente chiama per informazioni.
export const prodottiBottega: ProdottoBottega[] = [
  panettone("classico", "Classico", "Uvetta e canditi, come vuole la tradizione.", "750 g"),
  panettone("cioccolato-fondente", "Cioccolato fondente", "Impasto soffice con tanto cioccolato fondente.", "750 g"),
  panettone("tre-cioccolati", "3 cioccolati", "Cioccolato al latte, fondente e bianco nello stesso impasto.", "750 g"),
  panettone(
    "pistacchio-cioccolato-bianco",
    "Pistacchio e cioccolato bianco",
    "Pistacchio e cioccolato bianco, per chi lo vuole goloso.",
    "750 g",
  ),
  panettone(
    "birra-miele-castagno-uvetta",
    "Birra al miele di castagno e uvetta",
    "Fatto con birra al miele di castagno, con l'uvetta nell'impasto.",
    "1 kg",
  ),
  panettone("caffe-cioccolato-bianco", "Caffè e cioccolato bianco", "Dolce, con la punta amara del caffè.", "1 kg"),
  panettone("agrumi", "Agrumi", "Con limone e cedro canditi da noi."),
  panettone(
    "cioccolato-ciliegie-rhum",
    "Cioccolato fondente, ciliegie e rhum",
    "Cioccolato fondente e ciliegie, con una nota di rhum.",
    "1 kg",
  ),
];

export const nomeCompletoProdotto = (prodotto: Pick<ProdottoBottega, "nome" | "categoria">) =>
  prodotto.categoria === "panettoni" ? `Panettone ${prodotto.nome.toLowerCase()}` : prodotto.nome;

export const formatPrezzoBottega = (prezzo: number) =>
  `€${prezzo.toLocaleString("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const getWhatsAppPrenotazioneUrl = (prodotto: Pick<ProdottoBottega, "nome" | "categoria">) => {
  const messaggio = `Ciao carinostri, vorrei prenotare: ${nomeCompletoProdotto(prodotto)}. Potete confermarmi disponibilità e ritiro?`;
  return `https://wa.me/${BOTTEGA_WHATSAPP}?text=${encodeURIComponent(messaggio)}`;
};
