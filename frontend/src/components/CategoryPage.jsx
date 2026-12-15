import ProductIconCard from "./ProductIconCard.jsx";

/** Página de uma categoria (ou resultado de busca): produtos em grade de ícones. */
export default function CategoryPage({ titulo, produtos = [], onAdicionar, ehFavorito, onFavoritar }) {
  // O mesmo produto pode estar em várias lojas: mostra uma vez só.
  const unicos = [...new Map(produtos.map((p) => [p.nome, p])).values()];
  return (
    <section className="container vitrine">
      <div className="vitrine__topo">
        <h2>{titulo}</h2>
        <a href="#/">← Voltar ao início</a>
      </div>
      {unicos.length === 0
        ? <p className="vazio">Nenhum produto encontrado.</p>
        : <div className="grid grid--lojas">
            {unicos.map((p) => (
              <ProductIconCard key={p.id} produto={p} onAdicionar={onAdicionar}
                               favorito={ehFavorito ? ehFavorito(p) : false} onFavoritar={onFavoritar} />
            ))}
          </div>}
    </section>
  );
}
