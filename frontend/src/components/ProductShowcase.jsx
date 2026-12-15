import ProductCard from "./ProductCard.jsx";

/** Vitrine de produtos em destaque. */
export default function ProductShowcase({ titulo = "Produtos em destaque", produtos = [], onAdicionar, ehFavorito, onFavoritar }) {
  return (
    <section className="container vitrine">
      <div className="vitrine__topo"><h2>{titulo}</h2></div>
      <div className="grid grid--produtos">
        {produtos.map((p) => (
          <ProductCard key={p.id} produto={p} onAdicionar={onAdicionar}
                       favorito={ehFavorito ? ehFavorito(p) : false} onFavoritar={onFavoritar} />
        ))}
      </div>
    </section>
  );
}
