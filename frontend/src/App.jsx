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
import CartPage from "./components/CartPage.jsx";
import FavoritesPage from "./components/FavoritesPage.jsx";
import { useCarrinho } from "./hooks/useCarrinho.js";
import { useFavoritos } from "./hooks/useFavoritos.js";
import * as api from "./services/catalogoService.js";

// Rotas por hash: "#/" (início), "#/categoria/alimentos", "#/categoria/artesanato",
// "#/busca/termo", "#/loja/1", "#/carrinho" e "#/favoritos".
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

/** Filtra o catálogo conforme a rota (categoria ou busca); null = não é uma dessas rotas. */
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
  const carrinho = useCarrinho();
  const favoritos = useFavoritos();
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

  let conteudo;
  if (rota === "carrinho") {
    conteudo = (
      <CartPage itens={carrinho.itens} totalItens={carrinho.totalItens}
                onAlterarQtd={carrinho.alterarQtd} onRemover={carrinho.remover} onFinalizar={carrinho.limpar} />
    );
  } else if (rota === "favoritos") {
    conteudo = (
      <FavoritesPage itens={favoritos.itens} onAdicionarCarrinho={carrinho.adicionar} onRemover={favoritos.remover} />
    );
  } else if (idLoja) {
    conteudo = <StoreProfile id={idLoja} />;
  } else if (pagina) {
    conteudo = (
      <CategoryPage titulo={pagina.titulo} produtos={pagina.lista} onAdicionar={carrinho.adicionar}
                    ehFavorito={favoritos.ehFavorito} onFavoritar={favoritos.alternar} />
    );
  } else {
    conteudo = (
      <>
        <Banner banner={d.banner} />
        <CategoryTiles categorias={d.destaques} />
        <StoreShowcase lojas={d.lojas} />
        <ProductShowcase produtos={d.produtos.slice(0, 4)} onAdicionar={carrinho.adicionar}
                         ehFavorito={favoritos.ehFavorito} onFavoritar={favoritos.alternar} />
        <FreightQuote lojas={d.lojas} />
      </>
    );
  }

  return (
    <>
      <Header linksTopo={d.links} itensCarrinho={carrinho.totalItens} itensFavoritos={favoritos.total}
              onBuscar={(t) => { window.location.hash = t.trim() ? `/busca/${encodeURIComponent(t.trim())}` : "/"; }} />
      <CategoryNav categorias={d.menu} />
      {conteudo}
    </>
  );
}
