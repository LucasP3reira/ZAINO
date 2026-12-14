/** Banner principal. Com `imagem` usa a foto; sem ela, usa um degradê. */
export default function Banner({ banner }) {
  if (!banner) return null;
  const fundo = banner.imagem ? { backgroundImage: `linear-gradient(90deg,#0009,#0003),url(${banner.imagem})` } : undefined;
  return (
    <section className="banner" style={fundo}>
      <div className="container">
        <h1>{banner.titulo}</h1>
        <p>{banner.subtitulo}</p>
        <a className="btn" href={banner.ctaHref}>{banner.ctaTexto}</a>
      </div>
    </section>
  );
}
