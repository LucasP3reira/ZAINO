import { useState } from "react";

/** Aba "Carrinho de compras": lista os itens e termina com o botão "Finalizar compra". */
export default function CartPage({ itens, totalItens, onAlterarQtd, onRemover, onFinalizar }) {
  const [concluido, setConcluido] = useState(false);

  if (concluido) {
    return (
      <section className="container vitrine">
        <div className="carrinho__ok">
          <span>✅</span>
          <h2>Compra finalizada!</h2>
          <p>Obrigado por apoiar os produtores locais.</p>
          <a className="btn" href="#/">Voltar ao início</a>
        </div>
      </section>
    );
  }

  return (
    <section className="container vitrine">
      <div className="vitrine__topo">
        <h2>Carrinho de compras</h2>
        <a href="#/">← Continuar comprando</a>
      </div>

      {itens.length === 0 ? (
        <p className="vazio">Seu carrinho está vazio.</p>
      ) : (
        <>
          <ul className="carrinho__lista">
            {itens.map((i) => (
              <li key={i.chave} className="card carrinho__item">
                <div className="avatar"><span>{i.emoji}</span></div>
                <div className="carrinho__info">
                  <strong>{i.nome}</strong>
                  <small className="tag">{i.categoria}</small>
                  {i.nomeLoja && <small>{i.nomeLoja}</small>}
                </div>
                <div className="carrinho__qtd">
                  <button aria-label="Diminuir" onClick={() => onAlterarQtd(i.chave, -1)}>−</button>
                  <b>{i.qtd}</b>
                  <button aria-label="Aumentar" onClick={() => onAlterarQtd(i.chave, 1)}>+</button>
                </div>
                <button className="carrinho__rm" onClick={() => onRemover(i.chave)}>Remover</button>
              </li>
            ))}
          </ul>

          <div className="carrinho__resumo">
            <strong>{totalItens} {totalItens === 1 ? "item" : "itens"}</strong>
            <button className="btn" onClick={() => { onFinalizar(); setConcluido(true); }}>
              Finalizar compra
            </button>
          </div>
        </>
      )}
    </section>
  );
}
