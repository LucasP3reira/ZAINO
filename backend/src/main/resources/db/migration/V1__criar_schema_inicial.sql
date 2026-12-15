-- V1: schema inicial (DDL original do projeto ZAINO).
-- Regra do Flyway: depois de aplicada, uma migration NUNCA deve ser editada;
-- qualquer mudança vira uma nova versão (V6, V7...).

-- Extensão nativa de criptografia (usada para proteger pagamento.chave_pix)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE produto_alimento (
  id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome      VARCHAR(255) NOT NULL,
  preco     DOUBLE PRECISION NOT NULL,
  descricao VARCHAR(255) NULL,
  perecivel BOOLEAN NOT NULL
);

CREATE TABLE artesanato (
  id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome      VARCHAR(255) NOT NULL,
  preco     DOUBLE PRECISION NOT NULL,
  descricao VARCHAR(255) NULL
);

CREATE TABLE produtos (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_alimento   INTEGER NULL,       -- produto pode ser alimento...
  id_artesanato INTEGER NULL        -- ...ou artesanato (ver CHECK abaixo)
);

CREATE TABLE lojas (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  contato    NUMERIC NOT NULL,
  id_produto BIGINT NOT NULL,
  faz_frete  BOOLEAN NULL,
  cep        NUMERIC NOT NULL
);

CREATE TABLE pagamento (
  id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  chave_pix BYTEA NOT NULL          -- armazenada criptografada (pgp_sym_encrypt)
);

CREATE TABLE carrinho (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  total        DOUBLE PRECISION NOT NULL,
  num_itens    NUMERIC NOT NULL,
  valor_frete  DOUBLE PRECISION NOT NULL,
  id_pagamento BIGINT NOT NULL
);

CREATE TABLE freteiros (
  id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome    VARCHAR(255) NOT NULL,
  email   VARCHAR(255) NOT NULL,
  contato NUMERIC NOT NULL
);

CREATE TABLE usuario_comprador (
  id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome  VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL
);

-- 1 produto pode estar em N lojas
ALTER TABLE lojas
  ADD CONSTRAINT fk_lojas_produtos
  FOREIGN KEY (id_produto) REFERENCES produtos (id) ON DELETE CASCADE;

-- 1 artesanato pode estar em N registros de produtos
ALTER TABLE produtos
  ADD CONSTRAINT fk_produtos_artesanato
  FOREIGN KEY (id_artesanato) REFERENCES artesanato (id) ON DELETE SET NULL;

-- 1 alimento pode estar em N registros de produtos
ALTER TABLE produtos
  ADD CONSTRAINT fk_produtos_alimento
  FOREIGN KEY (id_alimento) REFERENCES produto_alimento (id) ON DELETE SET NULL;

-- Permite cadastrar um produto sendo apenas Alimento OU apenas Artesanato;
-- o CHECK garante que o registro não fique totalmente vazio.
ALTER TABLE produtos
  ADD CONSTRAINT chk_produtos_ao_menos_um_tipo
  CHECK (id_alimento IS NOT NULL OR id_artesanato IS NOT NULL);

-- Integridade referencial entre carrinho e pagamento
ALTER TABLE carrinho
  ADD CONSTRAINT fk_carrinho_pagamento
  FOREIGN KEY (id_pagamento) REFERENCES pagamento (id) ON DELETE RESTRICT;
