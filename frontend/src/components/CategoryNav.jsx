/** Barra de navegação por categorias, logo abaixo do cabeçalho. */
export default function CategoryNav({ categorias = [] }) {
  return (
    <nav className="catnav">
      <div className="container">
        <a className="catnav__todas" href="#">☰ Todas as categorias</a>
        {categorias.map((c) => <a key={c.id} href={c.href}>{c.nome}</a>)}
        <a href="#">Mais categorias ▾</a>
      </div>
    </nav>
  );
}
