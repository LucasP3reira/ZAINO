// Camada de dados. Busca no backend e, se ele estiver desligado, usa dados de exemplo.
// Os componentes NÃO mudam: eles só recebem props.
// Os campos seguem o banco: lojas (id, nome, fazFrete) e a view vw_lojas_produtos
// (nomeProduto, nomeLoja, categoria = "Alimento" | "Artesanato").

const espera = (dados) => new Promise((ok) => setTimeout(() => ok(dados), 150));

export const getLinksTopo = () =>
  espera([
    { rotulo: "Venda na Zaino", href: "#" },
    { rotulo: "Central do vendedor", href: "#" },
    { rotulo: "Ajuda", href: "#" },
  ]);

export const getMenuCategorias = () =>
  espera(["Alimentos", "Artesanato"]
    .map((nome) => ({ id: nome, nome, href: `#/categoria/${nome.toLowerCase()}` })));

export const getBanners = () =>
  espera([{
    id: 1,
    titulo: "O melhor da agricultura familiar gaúcha",
    subtitulo: "Produtos locais, feitos com carinho e tradição.",
    ctaTexto: "Conheça os produtores",
    ctaHref: "#",
    imagem: null, // ex.: "/banner-feira.jpg" (coloque o arquivo em public/)
  }]);

export const getCategoriasDestaque = () =>
  espera([
    { id: "alimentos", nome: "alimentos", href: "#/categoria/alimentos", imagem: null, cor: "#e0a526" },
    { id: "artesanato", nome: "artesanato", href: "#/categoria/artesanato", imagem: null, cor: "#b3202a" },
  ]);

export const getLojasExemplo = () =>
  espera([
    { id: 1, nome: "Queijaria Serra", emoji: "🧀", fazFrete: true },
    { id: 2, nome: "Mel do Campo", emoji: "🍯", fazFrete: true },
    { id: 3, nome: "Tramas do Sul", emoji: "🧶", fazFrete: false },
    { id: 4, nome: "Cerâmica Vale", emoji: "🏺", fazFrete: true },
    { id: 5, nome: "Geleias da Vó", emoji: "🫙", fazFrete: false },
    { id: 6, nome: "Padaria Colonial", emoji: "🍞", fazFrete: true },
  ].map((l) => ({ ...l, href: "#" })));

export const getProdutosExemplo = () =>
  espera([
    ["Pão de queijo (500g)", "Alimento", "Padaria Colonial"],
    ["Geleia de morango artesanal", "Alimento", "Geleias da Vó"],
    ["Queijo colonial", "Alimento", "Queijaria Serra"],
    ["Mel silvestre (500g)", "Alimento", "Mel do Campo"],
    ["Café em grãos (250g)", "Alimento", "Padaria Colonial"],
    ["Cuia de chimarrão decorada", "Artesanato", "Tramas do Sul"],
    ["Vaso de cerâmica", "Artesanato", "Cerâmica Vale"],
    ["Cesta de vime", "Artesanato", "Tramas do Sul"],
    ["Manta de tricô", "Artesanato", "Tramas do Sul"],
  ].map(([nome, categoria, nomeLoja], i) => ({ id: i + 1, nome, categoria, nomeLoja, emoji: emojiProduto(nome, categoria) })));

// Ícone do produto (até haver fotos reais): pelo nome, ou pela categoria.
function emojiProduto(nome, categoria) {
  const n = nome.toLowerCase();
  const mapa = [["queijo", "🧀"], ["pão", "🍞"], ["geleia", "🫙"], ["mel", "🍯"], ["café", "☕"],
    ["cuia", "🧉"], ["vaso", "🏺"], ["cerâmica", "🏺"], ["cesta", "🧺"], ["tricô", "🧶"], ["manta", "🧶"]];
  return mapa.find(([k]) => n.includes(k))?.[1] ?? (categoria === "Alimento" ? "🍽️" : "🎨");
}

async function buscarJson(caminho) {
  const r = await fetch(caminho);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

const EMOJIS_LOJA = ["🧀", "🍯", "🧶", "🏺", "🫙", "🍞"];

export async function getLojasDestaque() {
  try {
    const lojas = await buscarJson("/api/catalogo/lojas-destaque");
    return lojas.map((l, i) => ({ ...l, emoji: EMOJIS_LOJA[i % EMOJIS_LOJA.length], href: "#" }));
  } catch {
    return getLojasExemplo();
  }
}

export async function getProdutosDestaque() {
  try {
    const itens = await buscarJson("/api/catalogo/produtos-destaque");
    return itens.map((p, i) => ({
      id: `${p.idLoja}-${i}`,
      nome: p.nomeProduto,
      nomeLoja: p.nomeLoja,
      categoria: p.categoria,
      emoji: emojiProduto(p.nomeProduto, p.categoria),
    }));
  } catch {
    return getProdutosExemplo();
  }
}
/** Catálogo completo (todas as categorias) para as páginas de categoria e a busca. */
export async function getProdutosCatalogo() {
  try {
    const itens = await buscarJson("/api/catalogo/produtos");
    return itens.map((p) => ({
      id: `${p.categoria}-${p.id}`,
      nome: p.nome,
      nomeLoja: p.lojas, // pode ser nulo: produto ainda sem loja
      categoria: p.categoria,
      emoji: emojiProduto(p.nome, p.categoria),
    }));
  } catch {
    return getProdutosExemplo();
  }
}

/** Perfil de uma loja. Retorna null se não existir. */
export async function getLojaPerfil(id) {
  try {
    const r = await fetch(`/api/lojas/${id}`);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const l = await r.json();
    return {
      ...l,
      emoji: EMOJIS_LOJA[(l.id - 1) % EMOJIS_LOJA.length],
      produtos: l.produtos.map((p, i) => ({
        id: i, nome: p.nome, categoria: p.categoria, emoji: emojiProduto(p.nome, p.categoria),
      })),
    };
  } catch {
    // Backend indisponível: usa os dados de exemplo.
    const loja = (await getLojasExemplo()).find((x) => String(x.id) === String(id));
    if (!loja) return null;
    const produtos = (await getProdutosExemplo()).filter((p) => p.nomeLoja === loja.nome);
    return { ...loja, produtos };
  }
}
