const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export async function cotarFrete({ idLoja, cepDestino, quantidade = 1, perecivel = false }) {
  const params = new URLSearchParams({
    idLoja: String(idLoja),
    quantidade: String(quantidade),
    cepDestino,
    perecivel: String(perecivel),
  });
  const response = await fetch(`${API_BASE_URL}/api/frete/cotar?${params}`);

  if (!response.ok) {
    let mensagem = `Falha HTTP ${response.status} ao consultar o frete.`;
    try {
      const corpo = await response.json();
      if (corpo?.mensagem) mensagem = corpo.mensagem;
    } catch {
      // resposta sem JSON (ex.: backend desligado): mantém a mensagem genérica
    }
    throw new Error(mensagem);
  }

  const cotacoes = await response.json();
  if (!Array.isArray(cotacoes)) {
    throw new Error("A resposta do backend para cotação de frete é inválida.");
  }

  return cotacoes;
}
