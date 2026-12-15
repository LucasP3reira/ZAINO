/** Cartão de produto (imagem, categoria e nome; sem preço) com coração de favorito. */
export default function ProductCard({ produto, onAdicionar = () => {}, favorito = false, onFavoritar }) {
  return (
    <article className="card produto">
      {onFavoritar && (
        <button className={`fav${favorito ? " fav--on" : ""}`} aria-pressed={favorito}
                aria-label={favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                onClick={() => onFavoritar(produto)}>
          {favorito ? "♥" : "♡"}
        </button>
      )}
      <div className="produto__img">
        {produto.imagem ? <img src={produto.imagem} alt={produto.nome} /> : <span>{produto.emoji}</span>}
      </div>
      <small className="tag">{produto.categoria}</small>
      <strong>{produto.nome}</strong>
      <button className="btn btn--sm" onClick={() => onAdicionar(produto)}>Adicionar ao carrinho</button>
    </article>
  );
}
