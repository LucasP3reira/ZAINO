/** Cartão de uma loja (foto circular + nome); leva ao perfil da loja. */
export default function StoreCard({ loja }) {
  return (
    <a className="card store" href={`#/loja/${loja.id}`}>
      <div className="avatar">
        {loja.imagem ? <img src={loja.imagem} alt="" /> : <span>{loja.emoji}</span>}
      </div>
      <strong>{loja.nome}</strong>
      {loja.fazFrete && <small>Entrega disponível</small>}
    </a>
  );
}
