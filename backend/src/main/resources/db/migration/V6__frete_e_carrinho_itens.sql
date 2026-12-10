-- V6: colunas de logística/coordenadas para cálculo de frete regional RS e tabela de itens do carrinho

ALTER TABLE lojas
    ADD COLUMN IF NOT EXISTS latitude DOUBLE PRECISION NULL,
    ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION NULL;

ALTER TABLE freteiros
    ADD COLUMN IF NOT EXISTS cidade_base VARCHAR(100) DEFAULT 'Sapucaia do Sul',
    ADD COLUMN IF NOT EXISTS raio_atuacao_km DOUBLE PRECISION DEFAULT 60.0,
    ADD COLUMN IF NOT EXISTS valor_por_km DOUBLE PRECISION DEFAULT 1.85,
    ADD COLUMN IF NOT EXISTS aceita_perecivel BOOLEAN DEFAULT TRUE;

ALTER TABLE carrinho
    ADD COLUMN IF NOT EXISTS id_usuario BIGINT NULL REFERENCES usuario_comprador(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS cep_destino NUMERIC NULL,
    ADD COLUMN IF NOT EXISTS status VARCHAR(30) DEFAULT 'ABERTO';

CREATE TABLE IF NOT EXISTS carrinho_itens (
                                              id               INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                              id_carrinho      INTEGER NOT NULL REFERENCES carrinho(id) ON DELETE CASCADE,
    id_loja          BIGINT NOT NULL REFERENCES lojas(id) ON DELETE RESTRICT,
    id_freteiro      BIGINT NULL REFERENCES freteiros(id) ON DELETE SET NULL,
    quantidade       INTEGER NOT NULL DEFAULT 1,
    preco_unitario   DOUBLE PRECISION NOT NULL,
    valor_frete_item DOUBLE PRECISION NOT NULL DEFAULT 0.0
    );

CREATE INDEX IF NOT EXISTS idx_carrinho_itens_carrinho ON carrinho_itens (id_carrinho);
CREATE INDEX IF NOT EXISTS idx_carrinho_itens_loja     ON carrinho_itens (id_loja);

-- Atualiza freteiros existentes com parâmetros iniciais do Vale do Sinos / Região Metropolitana
UPDATE freteiros SET cidade_base = 'Sapucaia do Sul', raio_atuacao_km = 50.0, valor_por_km = 1.75, aceita_perecivel = TRUE
WHERE nome = 'Transportes Gaúcho';

UPDATE freteiros SET cidade_base = 'Porto Alegre', raio_atuacao_km = 80.0, valor_por_km = 2.10, aceita_perecivel = TRUE
WHERE nome = 'Entrega Rápida RS';