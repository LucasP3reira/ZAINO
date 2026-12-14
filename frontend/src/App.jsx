import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import CategoryNav from "./components/CategoryNav.jsx";
import Banner from "./components/Banner.jsx";
import CategoryTiles from "./components/CategoryTiles.jsx";
import StoreShowcase from "./components/StoreShowcase.jsx";
import ProductShowcase from "./components/ProductShowcase.jsx";
import FreightQuote from "./components/FreightQuote.jsx";
import CategoryPage from "./components/CategoryPage.jsx";
import StoreProfile from "./components/StoreProfile.jsx";
import * as api from "./services/catalogoService.js";

// Rotas por hash: "#/" (início), "#/categoria/alimentos", "#/categoria/artesanato", "#/busca/termo".
const CATEGORIAS = {
  alimentos: { titulo: "Alimentos", valor: "Alimento" },
  artesanato: { titulo: "Artesanato", valor: "Artesanato" },
};
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const lerRota = () => window.location.hash.replace(/^#\/?/, "");

function useRota() {
  const [rota, setRota] = useState(lerRota);
  useEffect(() => {
    const f = () => { setRota(lerRota()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return rota;
}

/** Decide o que mostrar no lugar da página inicial, conforme a rota. */
function paginaFiltrada(rota, produtos) {
  const [tipo, arg = ""] = rota.split("/");
  if (tipo === "categoria" && CATEGORIAS[arg]) {
    const { titulo, valor } = CATEGORIAS[arg];
    return { titulo, lista: produtos.filter((p) => p.categoria === valor) };
  }
  if (tipo === "busca" && arg) {
    const termo = decodeURIComponent(arg);
    return { titulo: `Resultados para "${termo}"`,
             lista: produtos.filter((p) => norm(`${p.nome} ${p.nomeLoja ?? ""}`).includes(norm(termo))) };
  }
  return null;
}

export default function App() {
  const [d, setD] = useState({ links: [], menu: [], banner: null, destaques: [], lojas: [], produtos: [], catalogo: [] });
  const [carrinho, setCarrinho] = useState([]);
  const rota = useRota();

  useEffect(() => {
    Promise.all([
      api.getLinksTopo(), api.getMenuCategorias(), api.getBanners(),
      api.getCategoriasDestaque(), api.getLojasDestaque(), api.getProdutosDestaque(), api.getProdutosCatalogo(),
    ]).then(([links, menu, banners, destaques, lojas, produtos, catalogo]) =>
      setD({ links, menu, banner: banners[0], destaques, lojas, produtos, catalogo }));
  }, []);

  const pagina = paginaFiltrada(rota, d.catalogo);
  const idLoja = rota.startsWith("loja/") ? rota.split("/")[1] : null;

  return (
    <>
      <Header linksTopo={d.links} itensCarrinho={carrinho.length}
              onBuscar={(t) => { window.location.hash = t.trim() ? `/busca/${encodeURIComponent(t.trim())}` : "/"; }} />
      <CategoryNav categorias={d.menu} />
      {idLoja ? (
        <StoreProfile id={idLoja} />
      ) : pagina ? (
        <CategoryPage titulo={pagina.titulo} produtos={pagina.lista} />
      ) : (
        <>
          <Banner banner={d.banner} />
          <CategoryTiles categorias={d.destaques} />
          <StoreShowcase lojas={d.lojas} />
          <ProductShowcase produtos={d.produtos.slice(0, 4)} onAdicionar={(p) => setCarrinho((c) => [...c, p])} />
          <FreightQuote lojas={d.lojas} />
        </>
      )}
    </>
  );
}
