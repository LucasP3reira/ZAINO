import StoreCard from "./StoreCard.jsx";

/** Vitrine "Lojas em destaque". */
export default function StoreShowcase({ titulo = "Lojas em destaque", lojas = [], verTodasHref = "#" }) {
  return (
    <section className="container vitrine">
      <div className="vitrine__topo">
        <h2>{titulo}</h2>
        <a href={verTodasHref}>Ver todas →</a>
      </div>
      <div className="grid grid--lojas">
        {lojas.map((l) => <StoreCard key={l.id} loja={l} />)}
      </div>
    </section>
  );
}
