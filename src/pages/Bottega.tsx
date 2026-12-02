import { useState } from "react";
import {
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  BadgeCheck,
  Phone,
  ShoppingBag,
  Wheat,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  BOTTEGA_TELEFONO,
  BOTTEGA_TELEFONO_LABEL,
  categorieBottega,
  formatPrezzoBottega,
  getWhatsAppPrenotazioneUrl,
  nomeCompletoProdotto,
  ORARI_BOTTEGA,
  prodottiBottega,
  type CategoriaBottega,
  type ProdottoBottega,
} from "@/data/bottegaData";
import mattarelloImpasto from "@/assets/mattarello-impasto.jpg.asset.json";
import pattern from "@/assets/pattern.svg";

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 });
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const ProductImage = ({ prodotto, className = "" }: { prodotto: ProdottoBottega; className?: string }) => (
  <img
    src={prodotto.immagine}
    alt={`Immagine di ${nomeCompletoProdotto(prodotto)}`}
    loading="lazy"
    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`}
  />
);

const BookingButton = ({ prodotto, className = "" }: { prodotto: ProdottoBottega; className?: string }) => (
  <Button asChild={prodotto.disponibile} disabled={!prodotto.disponibile} className={className}>
    {prodotto.disponibile ? (
      <a
        href={getWhatsAppPrenotazioneUrl(prodotto)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Prenota ${nomeCompletoProdotto(prodotto)} su WhatsApp`}
      >
        <MessageCircle aria-hidden="true" />
        Prenota
      </a>
    ) : (
      <>Non disponibile</>
    )}
  </Button>
);

const CallButton = ({ prodotto, className = "" }: { prodotto: ProdottoBottega; className?: string }) => (
  <Button asChild variant="outline" className={className}>
    <a href={`tel:${BOTTEGA_TELEFONO}`} aria-label={`Chiama per informazioni su ${nomeCompletoProdotto(prodotto)}`}>
      <Phone aria-hidden="true" />
      Chiama
    </a>
  </Button>
);

const PriceLabel = ({ prezzo, className = "" }: { prezzo?: number; className?: string }) =>
  prezzo !== undefined ? (
    <span className={`font-semibold text-primary ${className}`}>{formatPrezzoBottega(prezzo)}</span>
  ) : (
    <span className="text-xs uppercase tracking-widest text-primary">Prezzo su richiesta</span>
  );

const categorieAttive = categorieBottega.filter((item) =>
  prodottiBottega.some((prodotto) => prodotto.categoria === item.id),
);

const Bottega = () => {
  const [categoria, setCategoria] = useState<CategoriaBottega>("panettoni");
  const [selected, setSelected] = useState<ProdottoBottega | null>(null);
  const prodottiFiltrati = prodottiBottega.filter((prodotto) => prodotto.categoria === categoria);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <SEO
        title="La Bottega di carinostri · Panettoni a lievito madre"
        description="Panettoni fatti in casa con il nostro lievito madre. Prenota su WhatsApp e ritira nel weekend da carinostri a Sala d'Istrana."
        path="/bottega"
      />

      <section className="relative min-h-[68svh] flex items-center justify-center overflow-hidden bg-foreground px-5 pb-20 pt-32">
        <img
          src={mattarelloImpasto.url}
          alt="Lavorazione artigianale dell'impasto a lievito madre"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-foreground/75" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Dal nostro lievito madre</p>
          <h1 className="text-4xl font-normal leading-tight text-background sm:text-5xl md:text-6xl">
            La Bottega di carinostri
          </h1>
          <div className="mx-auto my-6 h-px w-12 bg-primary" />
          <p className="text-base leading-relaxed text-background/85 md:text-lg">I nostri lievitati, ogni weekend</p>
          <Button asChild size="lg" className="mt-8 tracking-widest uppercase">
            <a href="#prodotti">Scopri i panettoni</a>
          </Button>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background px-5 py-16 md:py-24">
        <img src={pattern} alt="" aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 w-72 opacity-[0.04]" />
        <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary">
            <Wheat size={21} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Dentro la nostra pizzeria</p>
          <h2 className="text-3xl font-normal text-foreground md:text-4xl">Cos'è la Bottega</h2>
          <div className="mx-auto my-6 h-px w-10 bg-primary" />
          <p className="leading-relaxed text-muted-foreground">
            La Bottega è un piccolo negozio dentro carinostri, nello stesso posto della pizzeria. Nel weekend potete
            trovare i lievitati che prepariamo in casa, con lo stesso lievito madre e la stessa cura dei nostri impasti.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            In questo periodo i protagonisti sono i panettoni; durante tutto l'anno la proposta cambia con altri
            lievitati, seguendo le stagioni e la nostra voglia di sperimentare.
          </p>
        </Reveal>
      </section>

      <section id="prodotti" className="scroll-mt-28 bg-card px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Fatti da noi</p>
            <h2 className="text-3xl font-normal text-card-foreground md:text-4xl">I panettoni della Bottega</h2>
            <div className="mx-auto my-6 h-px w-10 bg-primary" />
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Scegli il tuo panettone e prenotalo su WhatsApp. Per prezzi e informazioni chiamaci al {BOTTEGA_TELEFONO_LABEL}.
            </p>
          </Reveal>

          {categorieAttive.length > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Filtra i prodotti per categoria">
            {categorieAttive.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={categoria === item.id ? "default" : "outline"}
                aria-pressed={categoria === item.id}
                onClick={() => setCategoria(item.id)}
                className="min-w-36 tracking-wide"
              >
                {item.label}
              </Button>
            ))}
          </div>
          )}

          <div key={categoria} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {prodottiFiltrati.map((prodotto, index) => (
              <Reveal key={prodotto.id} delay={index * 90} className={categoria === "altri-lievitati" ? "lg:col-span-2" : ""}>
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <button
                    type="button"
                    onClick={() => setSelected(prodotto)}
                    className="flex flex-1 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    aria-label={`Apri il dettaglio di ${prodotto.nome}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <ProductImage prodotto={prodotto} />
                      {!prodotto.disponibile && (
                        <span className="absolute inset-x-0 bottom-0 bg-foreground/85 px-3 py-2 text-center text-xs uppercase tracking-widest text-background">
                          Non disponibile
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-primary">
                        {categorieBottega.find((item) => item.id === prodotto.categoria)?.label}
                      </p>
                      <h3 className="text-2xl font-normal leading-tight text-foreground">{prodotto.nome}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{prodotto.descrizione}</p>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                        <span className="text-xs uppercase tracking-widest text-muted-foreground">{prodotto.peso ?? ""}</span>
                        <PriceLabel prezzo={prodotto.prezzo} className="text-xl" />
                      </div>
                    </div>
                  </button>
                  <div className="grid grid-cols-2 gap-2 px-5 pb-5">
                    <CallButton prodotto={prodotto} />
                    <BookingButton prodotto={prodotto} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Semplice, senza pagamenti online</p>
            <h2 className="text-3xl font-normal text-foreground md:text-4xl">Come funziona</h2>
            <div className="mx-auto my-6 h-px w-10 bg-primary" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: CalendarCheck,
                title: "Prenoti",
                text: "Scegli un prodotto e inviaci la richiesta su WhatsApp con il pulsante Prenota.",
              },
              {
                icon: BadgeCheck,
                title: "Ricevi conferma",
                text: "Ti rispondiamo per confermare la disponibilità e accordarci sul ritiro.",
              },
              {
                icon: ShoppingBag,
                title: "Ritiri in bottega",
                text: "Passi da carinostri nel weekend e ritiri il tuo panettone.",
              },
            ].map((passo, index) => (
              <Reveal key={passo.title} delay={index * 100}>
                <div className="relative h-full rounded-md border border-border bg-card p-7 text-center">
                  <span className="absolute right-4 top-3 text-3xl text-primary/20">0{index + 1}</span>
                  <passo.icon className="mx-auto mb-4 text-primary" size={28} strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="text-2xl font-normal text-card-foreground">{passo.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{passo.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-foreground px-5 py-16 md:py-20">
        <img src={pattern} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 w-64 opacity-[0.04]" />
        <Reveal className="relative z-10 mx-auto max-w-5xl">
          <div className="text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Vi aspettiamo nel weekend</p>
            <h2 className="text-3xl font-normal text-background md:text-4xl">Passa a trovarci in Bottega</h2>
            <div className="mx-auto my-6 h-px w-10 bg-primary" />
          </div>
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div className="flex flex-col items-center gap-3">
              <Clock className="text-primary" size={23} aria-hidden="true" />
              <h3 className="text-sm uppercase tracking-widest text-background">Orari del weekend</h3>
              <p className="text-sm leading-relaxed text-background/80">
                {ORARI_BOTTEGA.map((orario) => (
                  <span key={orario.giorno} className="block">
                    {orario.giorno} {orario.fasce}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <MapPin className="text-primary" size={23} aria-hidden="true" />
              <h3 className="text-sm uppercase tracking-widest text-background">Dove siamo</h3>
              <p className="text-sm leading-relaxed text-background/80">Via Francesco Baracca, 64<br />31036 Sala d'Istrana (TV)</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Phone className="text-primary" size={23} aria-hidden="true" />
              <h3 className="text-sm uppercase tracking-widest text-background">Contatti</h3>
              <div className="flex flex-col gap-1 text-sm text-background/80">
                <a href="tel:0422547305" className="transition-colors hover:text-primary">0422 547305</a>
                <a href="mailto:carinostri@gmail.com" className="inline-flex items-center justify-center gap-2 transition-colors hover:text-primary">
                  <Mail size={14} aria-hidden="true" /> carinostri@gmail.com
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-lg p-0">
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/3] overflow-hidden bg-muted md:aspect-auto md:min-h-full">
                <ProductImage prodotto={selected} />
              </div>
              <div className="p-6 md:p-8">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-primary">
                  {categorieBottega.find((item) => item.id === selected.categoria)?.label}
                </p>
                <DialogTitle className="pr-6 text-3xl font-normal leading-tight text-foreground">{selected.nome}</DialogTitle>
                <DialogDescription className="mt-4 leading-relaxed">{selected.descrizione}</DialogDescription>
                {(selected.ingredienti?.length || selected.allergeni?.length) ? (
                  <div className="mt-6 space-y-5 text-sm">
                    {selected.ingredienti?.length ? (
                      <div>
                        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Ingredienti</h3>
                        <p className="leading-relaxed text-muted-foreground">{selected.ingredienti.join(", ")}.</p>
                      </div>
                    ) : null}
                    {selected.allergeni?.length ? (
                      <div>
                        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Allergeni</h3>
                        <p className="leading-relaxed text-muted-foreground">{selected.allergeni.join(", ")}.</p>
                      </div>
                    ) : null}
                  </div>
                ) : null}
                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-sm uppercase tracking-widest text-muted-foreground">{selected.peso ?? ""}</span>
                  <PriceLabel prezzo={selected.prezzo} className="text-2xl" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Per prezzo e informazioni chiamaci al {BOTTEGA_TELEFONO_LABEL}.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <CallButton prodotto={selected} />
                  <BookingButton prodotto={selected} />
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};

export default Bottega;
