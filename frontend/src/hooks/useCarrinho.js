import { useEffect, useState } from "react";

const CHAVE_STORAGE = "zaino-carrinho";
const chaveDoProduto = (p) => `${p.categoria}|${p.nome}`;

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

/** Estado do carrinho: itens com quantidade, salvos no navegador. */
export function useCarrinho() {
  const [itens, setItens] = useState(carregar);

  useEffect(() => {
    try { localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens)); } catch { /* ignora */ }
  }, [itens]);

  const adicionar = (p) => setItens((atual) => {
    const chave = chaveDoProduto(p);
    return atual.some((i) => i.chave === chave)
      ? atual.map((i) => (i.chave === chave ? { ...i, qtd: i.qtd + 1 } : i))
      : [...atual, { chave, nome: p.nome, categoria: p.categoria, nomeLoja: p.nomeLoja, emoji: p.emoji, qtd: 1 }];
  });

  const alterarQtd = (chave, delta) => setItens((atual) =>
    atual.map((i) => (i.chave === chave ? { ...i, qtd: i.qtd + delta } : i)).filter((i) => i.qtd > 0));

  const remover = (chave) => setItens((atual) => atual.filter((i) => i.chave !== chave));
  const limpar = () => setItens([]);
  const totalItens = itens.reduce((soma, i) => soma + i.qtd, 0);

  return { itens, totalItens, adicionar, alterarQtd, remover, limpar };
}
