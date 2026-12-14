/** Cartão de produto (imagem, categoria e nome; sem preço). */
export default function ProductCard({ produto, onAdicionar = () => {} }) {
  return (
    <article className="card produto">
      <div className="produto__img">
        {produto.imagem ? <img src={produto.imagem} alt={produto.nome} /> : <span>{produto.emoji}</span>}
      </div>
      <small className="tag">{produto.categoria}</small>
      <strong>{produto.nome}</strong>
      <button className="btn btn--sm" onClick={() => onAdicionar(produto)}>Adicionar ao carrinho</button>
    </article>
  );
}