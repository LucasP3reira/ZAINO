/** Produto como ícone circular (mesmo estilo das "Lojas em destaque"), com coração de favorito. */
export default function ProductIconCard({ produto, onAdicionar, favorito = false, onFavoritar }) {
  return (
    <div className="card store">
      {onFavoritar && (
        <button className={`fav${favorito ? " fav--on" : ""}`} aria-pressed={favorito}
                aria-label={favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                onClick={() => onFavoritar(produto)}>
          {favorito ? "♥" : "♡"}
        </button>
      )}
      <div className="avatar">
        {produto.imagem ? <img src={produto.imagem} alt="" /> : <span>{produto.emoji}</span>}
      </div>
      <strong>{produto.nome}</strong>
      {produto.nomeLoja && <small className="loja">{produto.nomeLoja}</small>}
      {onAdicionar && (
        <button className="btn btn--sm" onClick={() => onAdicionar(produto)}>Adicionar ao carrinho</button>
      )}
    </div>
  );
}
