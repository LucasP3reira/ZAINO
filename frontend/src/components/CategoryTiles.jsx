/** Blocos grandes de categoria (alimentos / artesanato). */
export default function CategoryTiles({ categorias = [] }) {
  return (
    <section className="container tiles">
      {categorias.map((c) => (
        <a key={c.id} href={c.href} className="tile"
           style={{ background: c.imagem ? `url(${c.imagem}) center/cover` : c.cor }}>
          <span>{c.nome}</span>
        </a>
      ))}
    </section>
  );
}
