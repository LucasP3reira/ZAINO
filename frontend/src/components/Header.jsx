import { useState } from "react";

/** Faixa superior + logo + busca + ações (conta, favoritos, carrinho). */
export default function Header({ linksTopo = [], onBuscar = () => {}, itensCarrinho = 0, itensFavoritos = 0 }) {
  const [termo, setTermo] = useState("");
  return (
    <header>
      <div className="topbar">
        <div className="container">
          {linksTopo.map((l) => <a key={l.rotulo} href={l.href}>{l.rotulo}</a>)}
        </div>
      </div>
      <div className="container header__main">
        <a className="logo" href="#/" aria-label="Zaino – início">Zaino</a>
        <form className="busca" onSubmit={(e) => { e.preventDefault(); onBuscar(termo); }}>
          <input value={termo} onChange={(e) => setTermo(e.target.value)}
                 placeholder="Buscar produtos, lojas e artesãos" aria-label="Buscar" />
          <button type="submit" aria-label="Buscar">🔍</button>
        </form>
        <nav className="acoes">
          <a href="#"><span>👤</span>Minha conta ▾</a>
          <a href="#/favoritos"><span>♡{itensFavoritos > 0 && <b className="badge">{itensFavoritos}</b>}</span>Meus favoritos</a>
          <a href="#/carrinho"><span>🛒{itensCarrinho > 0 && <b className="badge">{itensCarrinho}</b>}</span>Carrinho</a>
        </nav>
      </div>
    </header>
  );
}
