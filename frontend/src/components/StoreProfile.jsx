import { useEffect, useState } from "react";
import ProductIconCard from "./ProductIconCard.jsx";
import { getLojaPerfil } from "../services/catalogoService.js";

/** Perfil de uma loja: dados de contato e produtos vendidos. */
export default function StoreProfile({ id }) {
  const [loja, setLoja] = useState(undefined); // undefined = carregando, null = não encontrada

  useEffect(() => {
    setLoja(undefined);
    getLojaPerfil(id).then(setLoja);
  }, [id]);

  if (loja === undefined) return <section className="container vitrine"><p>Carregando…</p></section>;
  if (loja === null) {
    return (
      <section className="container vitrine">
        <p className="vazio">Loja não encontrada.</p>
        <a href="#/">← Voltar ao início</a>
      </section>
    );
  }

  return (
    <section className="container vitrine">
      <div className="vitrine__topo"><a href="#/">← Voltar ao início</a></div>
      <div className="perfil">
        <div className="avatar"><span>{loja.emoji}</span></div>
        <div>
          <h1>{loja.nome}</h1>
          <span className="selo">{loja.fazFrete ? "Entrega disponível" : "Retirada no local"}</span>
          {loja.contato && <p>📞 {loja.contato}</p>}
          {loja.email && <p>✉️ <a href={`mailto:${loja.email}`}>{loja.email}</a></p>}
        </div>
      </div>
      <h2 className="sub">Produtos da loja</h2>
      {loja.produtos.length === 0
        ? <p className="vazio">Esta loja ainda não cadastrou produtos.</p>
        : <div className="grid grid--lojas">{loja.produtos.map((p) => <ProductIconCard key={p.id} produto={p} />)}</div>}
    </section>
  );
}
