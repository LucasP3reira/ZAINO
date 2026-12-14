import { useState } from "react";
import { cotarFrete } from "../services/freteService.js";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function FreightQuote({ lojas = [] }) {
  const [form, setForm] = useState({
    idLoja: "",
    cepDestino: "",
    quantidade: "1",
    perecivel: false,
  });
  const [cotacoes, setCotacoes] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setCarregando(true);
    setErro("");
    setCotacoes(null);

    try {
      const resultado = await cotarFrete({
        idLoja: Number(form.idLoja),
        cepDestino: form.cepDestino.replace(/\D/g, ""),
        quantidade: Number(form.quantidade),
        perecivel: form.perecivel,
      });
      setCotacoes(resultado);
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Não foi possível consultar o frete.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="container frete" aria-labelledby="frete-titulo">
      <h2 id="frete-titulo">Consultar opções de entrega</h2>
      <p>Consulte retirada, entrega da loja ou freteiro parceiro pelo CEP de destino.</p>
      <form className="frete__form" onSubmit={handleSubmit}>
        <label>
          Loja
          {lojas.length > 0 ? (
            <select
              required
              value={form.idLoja}
              onChange={(event) => setForm({ ...form, idLoja: event.target.value })}
            >
              <option value="">Selecione...</option>
              {lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          ) : (
            <input
              type="number" min="1" step="1" required
              value={form.idLoja}
              onChange={(event) => setForm({ ...form, idLoja: event.target.value })}
            />
          )}
        </label>
        <label>
          CEP de destino
          <input
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[0-9]{5}-?[0-9]{3}"
            maxLength="9"
            placeholder="00000-000"
            required
            value={form.cepDestino}
            onChange={(event) => setForm({ ...form, cepDestino: event.target.value })}
          />
        </label>
        <label>
          Quantidade
          <input
            type="number"
            min="1"
            max="2147483647"
            step="1"
            required
            value={form.quantidade}
            onChange={(event) => setForm({ ...form, quantidade: event.target.value })}
          />
        </label>
        <label className="frete__perecivel">
          <input
            type="checkbox"
            checked={form.perecivel}
            onChange={(event) => setForm({ ...form, perecivel: event.target.checked })}
          />
          Produto perecível
        </label>
        <button className="btn" type="submit" disabled={carregando}>
          {carregando ? "Consultando..." : "Calcular frete"}
        </button>
      </form>
      <small className="frete__nota">Selecione uma loja cadastrada para consultar o frete.</small>
      <div className="frete__resultado" aria-live="polite">
        {erro && <p className="frete__erro" role="alert">{erro}</p>}
        {cotacoes?.length === 0 && <p>Nenhuma opção de frete disponível para esses dados.</p>}
        {cotacoes?.length > 0 && (
          <ul>
            {cotacoes.map((cotacao, index) => (
              <li key={`${cotacao.modalidade}-${cotacao.idFreteiro ?? "loja"}-${index}`}>
                <strong>{cotacao.nomeTransportador}</strong>
                <span>{cotacao.prazoEstimado}</span>
                <span>{cotacao.distanciaKm.toFixed(2)} km</span>
                <b>{brl.format(cotacao.valorFrete)}</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
