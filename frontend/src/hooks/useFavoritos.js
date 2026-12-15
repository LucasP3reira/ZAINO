import { useEffect, useState } from "react";

const CHAVE_STORAGE = "zaino-favoritos";
const chaveDoProduto = (p) => `${p.categoria}|${p.nome}`;

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

/** Favoritos: cada produto aparece UMA vez só (diferente do carrinho). Salvos no navegador. */
export function useFavoritos() {
  const [itens, setItens] = useState(carregar);

  useEffect(() => {
    try { localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens)); } catch { /* ignora */ }
  }, [itens]);

  const ehFavorito = (p) => itens.some((i) => i.chave === chaveDoProduto(p));

  // Liga/desliga: se já é favorito, remove; senão, adiciona (nunca duplica).
  const alternar = (p) => setItens((atual) => {
    const chave = chaveDoProduto(p);
    return atual.some((i) => i.chave === chave)
      ? atual.filter((i) => i.chave !== chave)
      : [...atual, { chave, nome: p.nome, categoria: p.categoria, nomeLoja: p.nomeLoja, emoji: p.emoji }];
  });

  const remover = (chave) => setItens((atual) => atual.filter((i) => i.chave !== chave));

  return { itens, total: itens.length, ehFavorito, alternar, remover };
}
