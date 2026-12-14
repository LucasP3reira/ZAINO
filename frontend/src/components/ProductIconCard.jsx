/** Produto como ícone circular (mesmo estilo das "Lojas em destaque"), sem preço. */
export default function ProductIconCard({ produto }) {
  return (
    <div className="card store">
      <div className="avatar">
        {produto.imagem ? <img src={produto.imagem} alt="" /> : <span>{produto.emoji}</span>}
      </div>
      <strong>{produto.nome}</strong>
      {produto.nomeLoja && <small className="loja">{produto.nomeLoja}</small>}
    </div>
  );
}