/** Aba "Meus favoritos": cada produto com "Adicionar ao carrinho" e, abaixo, "Remover produto". */
export default function FavoritesPage({ itens, onAdicionarCarrinho, onRemover }) {
  return (
    <section className="container vitrine">
      <div className="vitrine__topo">
        <h2>Meus favoritos</h2>
        <a href="#/">← Voltar ao início</a>
      </div>

      {itens.length === 0 ? (
        <p className="vazio">Você ainda não favoritou nenhum produto. Toque no ♡ de um produto para salvá-lo aqui.</p>
      ) : (
        <ul className="carrinho__lista">
          {itens.map((i) => (
            <li key={i.chave} className="card carrinho__item">
              <div className="avatar"><span>{i.emoji}</span></div>
              <div className="carrinho__info">
                <strong>{i.nome}</strong>
                <small className="tag">{i.categoria}</small>
                {i.nomeLoja && <small>{i.nomeLoja}</small>}
              </div>
              <div className="fav__acoes">
                <button className="btn btn--sm" onClick={() => onAdicionarCarrinho(i)}>Adicionar ao carrinho</button>
                <button className="carrinho__rm" onClick={() => onRemover(i.chave)}>Remover produto</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
