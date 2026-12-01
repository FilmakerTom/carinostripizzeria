export type CategoriaBottega = "panettoni" | "altri-lievitati";

export interface ProdottoBottega {
  id: string;
  slug: string;
  nome: string;
  categoria: CategoriaBottega;
  descrizione: string;
  descrizioneCompleta: string;
  ingredienti: string[];
  allergeni: string[];
  peso: string;
  prezzo: number;
  immagine: string;
  disponibile: boolean;
}

export const categorieBottega: { id: CategoriaBottega; label: string }[] = [
  { id: "panettoni", label: "Panettoni" },
  { id: "altri-lievitati", label: "Altri lievitati" },
];

export const BOTTEGA_WHATSAPP = "393406264069";
export const IMMAGINE_PLACEHOLDER_BOTTEGA = "/bottega/placeholder-lievitato.svg";

// Orari di ritiro in Bottega: modifica qui se cambiano.
export const ORARI_BOTTEGA: { giorno: string; fasce: string }[] = [
  { giorno: "Sabato", fasce: "10:00 – 13:00" },
  { giorno: "Domenica", fasce: "10:00 – 13:00 e 15:30 – 19:00" },
];

// Dati dimostrativi: modifica qui prodotti, prezzi, disponibilità e fotografie.
export const prodottiBottega: ProdottoBottega[] = [
  {
    id: "panettone-classico",
    slug: "panettone-classico",
    nome: "Panettone Classico",
    categoria: "panettoni",
    descrizione: "Uvetta, arancia candita e vaniglia, con una mollica soffice e profumata.",
    descrizioneCompleta:
      "Il nostro panettone più tradizionale, preparato con lievito madre e una lunga lievitazione. L'uvetta e l'arancia candita incontrano il profumo della vaniglia in una consistenza leggera e fondente.",
    ingredienti: [
      "Farina di grano tenero",
      "Burro",
      "Tuorlo d'uovo",
      "Zucchero",
      "Uvetta",
      "Arancia candita",
      "Lievito madre",
      "Miele",
      "Vaniglia",
      "Sale",
    ],
    allergeni: ["Glutine", "Uova", "Latte", "Può contenere tracce di frutta a guscio"],
    peso: "1 kg",
    prezzo: 28,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
  {
    id: "panettone-cioccolato",
    slug: "panettone-cioccolato",
    nome: "Panettone al Cioccolato",
    categoria: "panettoni",
    descrizione: "Gocce di cioccolato fondente e una nota delicata di vaniglia.",
    descrizioneCompleta:
      "Un impasto al lievito madre arricchito da generose gocce di cioccolato fondente. La lunga lievitazione dona sofficità, mentre il cioccolato porta un gusto pieno senza coprire i profumi dell'impasto.",
    ingredienti: [
      "Farina di grano tenero",
      "Burro",
      "Tuorlo d'uovo",
      "Zucchero",
      "Cioccolato fondente",
      "Lievito madre",
      "Miele",
      "Vaniglia",
      "Sale",
    ],
    allergeni: ["Glutine", "Uova", "Latte", "Soia", "Può contenere tracce di frutta a guscio"],
    peso: "1 kg",
    prezzo: 30,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
  {
    id: "panettone-pistacchio",
    slug: "panettone-pistacchio",
    nome: "Panettone al Pistacchio",
    categoria: "panettoni",
    descrizione: "Crema al pistacchio e granella, con un gusto ricco e avvolgente.",
    descrizioneCompleta:
      "Soffice impasto al lievito madre con crema al pistacchio e una finitura di granella. Una versione golosa, equilibrata dalla nota leggermente sapida del pistacchio.",
    ingredienti: [
      "Farina di grano tenero",
      "Burro",
      "Tuorlo d'uovo",
      "Zucchero",
      "Crema al pistacchio",
      "Granella di pistacchio",
      "Lievito madre",
      "Miele",
      "Sale",
    ],
    allergeni: ["Glutine", "Uova", "Latte", "Pistacchi", "Può contenere tracce di altra frutta a guscio e soia"],
    peso: "1 kg",
    prezzo: 34,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
  {
    id: "panettone-albicocca-zenzero",
    slug: "panettone-albicocca-zenzero",
    nome: "Panettone Albicocca e Zenzero",
    categoria: "panettoni",
    descrizione: "Albicocca morbida e zenzero candito per un profumo fresco e speziato.",
    descrizioneCompleta:
      "La dolcezza dell'albicocca incontra il carattere delicatamente piccante dello zenzero candito. Un panettone al lievito madre profumato e soffice, con un equilibrio fresco e insolito.",
    ingredienti: [
      "Farina di grano tenero",
      "Burro",
      "Tuorlo d'uovo",
      "Zucchero",
      "Albicocche",
      "Zenzero candito",
      "Lievito madre",
      "Miele",
      "Vaniglia",
      "Sale",
    ],
    allergeni: ["Glutine", "Uova", "Latte", "Può contenere tracce di frutta a guscio e soia"],
    peso: "1 kg",
    prezzo: 32,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
  {
    id: "pane-pasta-madre",
    slug: "pane-pasta-madre",
    nome: "Pane di Pasta Madre",
    categoria: "altri-lievitati",
    descrizione: "Crosta croccante e mollica alveolata, con lievitazione lenta.",
    descrizioneCompleta:
      "Un pane quotidiano fatto con il nostro lievito madre, pochi ingredienti e tempi lunghi. La crosta è croccante, la mollica profumata e leggermente acidula, come vuole la tradizione.",
    ingredienti: ["Farina di grano tenero", "Acqua", "Lievito madre", "Sale"],
    allergeni: ["Glutine"],
    peso: "800 g",
    prezzo: 7,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
  {
    id: "focaccia-del-weekend",
    slug: "focaccia-del-weekend",
    nome: "Focaccia del Weekend",
    categoria: "altri-lievitati",
    descrizione: "Soffice e dorata, con olio extravergine d'oliva e sale in fiocchi.",
    descrizioneCompleta:
      "Una focaccia ad alta idratazione preparata con il nostro lievito madre e una lunga lievitazione. Leggera, alveolata e rifinita semplicemente con olio extravergine d'oliva e sale in fiocchi.",
    ingredienti: ["Farina di grano tenero", "Acqua", "Lievito madre", "Olio extravergine d'oliva", "Sale"],
    allergeni: ["Glutine"],
    peso: "700 g",
    prezzo: 10,
    immagine: IMMAGINE_PLACEHOLDER_BOTTEGA,
    disponibile: true,
  },
];

export const formatPrezzoBottega = (prezzo: number) =>
  `€${prezzo.toLocaleString("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const getWhatsAppPrenotazioneUrl = (prodotto: Pick<ProdottoBottega, "nome">) => {
  const messaggio = `Ciao Carinostri, vorrei prenotare ${prodotto.nome} alla Bottega. Potete confermarmi disponibilità e ritiro?`;
  return `https://wa.me/${BOTTEGA_WHATSAPP}?text=${encodeURIComponent(messaggio)}`;
};
