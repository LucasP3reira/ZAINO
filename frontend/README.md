# ZAINO – frontend (React + Vite)

    npm install
    npm run dev      # http://localhost:5173  (proxy /api -> http://localhost:8080)

## Integração com o backend
- A cotação de frete usa `GET /api/frete/cotar` com os parâmetros `idLoja`, `quantidade`, `cepDestino` e `perecivel`.
- Em desenvolvimento, o Vite encaminha `/api` para `http://localhost:8080`.
- Para apontar para outro endereço de API, defina `VITE_API_BASE_URL` no ambiente de build.
- O backend ainda não oferece endpoints REST para o catálogo; a vitrine continua usando dados demonstrativos.

## Estrutura
- `src/components/` – Header, CategoryNav, Banner, CategoryTiles, StoreShowcase/StoreCard, ProductShowcase/ProductCard (só recebem props).
- `src/services/catalogoService.js` – dados demonstrativos do catálogo.
- `src/services/freteService.js` – cliente da API de cotação de frete.
- `src/App.jsx` – compõe a página e busca os dados.
- Imagens reais: coloque em `public/` e informe o caminho no campo `imagem` dos dados.
