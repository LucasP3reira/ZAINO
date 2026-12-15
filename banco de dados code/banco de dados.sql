--Nova senha 123456789abc
--Extensão nativa de criptografia no banco
create extension IF not exists pgcrypto;

create table produto_alimento (
  id INTEGER generated always as identity primary key,
  nome VARCHAR(255) not null,
  preco DOUBLE PRECISION not null,
  descricao VARCHAR(255) null,
  perecivel BOOLEAN not null
);

create table artesanato (
  id INTEGER generated always as identity primary key,
  nome VARCHAR(255) not null,
  preco DOUBLE PRECISION not null,
  descricao VARCHAR(255) null
);

create table produtos (
  id INTEGER generated always as identity primary key,
  id_alimento INTEGER not null,
  id_artesanato INTEGER not null
);

create table lojas (
  id BIGINT generated always as identity primary key,
  nome VARCHAR(255) not null,
  email VARCHAR(255) not null,
  contato NUMERIC not null,
  id_produto INTEGER not null,
  faz_frete BOOLEAN null,
  cep numeric not null
);

create table pagamento (
  id BIGINT generated always as identity primary key,
  chave_pix bytea not null
);

create table carrinho (
  id INTEGER generated always as identity primary key,
  total DOUBLE PRECISION not null,
  num_itens NUMERIC not null,
  valor_frete DOUBLE PRECISION not null,
  id_pagamento BIGINT not null
);

create table freteiros (
  id BIGINT generated always as identity primary key,
  nome VARCHAR(255) not null,
  email VARCHAR(255) not null,
  contato NUMERIC not null
);

create table usuario_comprador (
  id BIGINT generated always as identity primary key,
  nome VARCHAR(255) not null,
  email VARCHAR(255) not null
);

--(1 produto pode estar em N lojas)
alter table lojas
add constraint fk_lojas_produtos foreign KEY (id_produto) references produtos (id) on delete CASCADE;

--(1 artesanato pode estar em N registros de produtos)
alter table produtos
add constraint fk_produtos_artesanato foreign KEY (id_artesanato) references artesanato (id) on delete set null;

--(1 alimento pode estar em N registros de produtos)
alter table produtos
add constraint fk_produtos_alimento foreign KEY (id_alimento) references produto_alimento (id) on delete set null;

select
  l.id as id_loja,
  l.nome as nome_loja,
  l.faz_frete,
  pa.nome as nome_alimento,
  pa.preco as preco_alimento,
  ar.nome as nome_artesanato,
  ar.preco as preco_artesanato
from
  lojas l
  join produtos p on l.id_produto = p.id
  left join produto_alimento pa on p.id_alimento = pa.id
  left join artesanato ar on p.id_artesanato = ar.id;

select
  l.id as id_loja,
  l.nome as nome_loja,
  l.cep,
  l.faz_frete,
  COALESCE(pa.nome, ar.nome) as nome_produto,
  COALESCE(pa.preco, ar.preco) as preco_produto,
  case
    when pa.id is not null then 'Alimento'
    when ar.id is not null then 'Artesanato'
  end as categoria
from
  lojas l
  join produtos p on l.id_produto = p.id
  left join produto_alimento pa on p.id_alimento = pa.id
  left join artesanato ar on p.id_artesanato = ar.id;

create user app_ZAINO
with
  PASSWORD '5392r#@$*893hfj';

grant CONNECT on DATABASE postgres to app_ZAINO;

grant USAGE on SCHEMA public to app_ZAINO;

grant
select
,
  INSERT,
update,
DELETE on all TABLES in SCHEMA public to app_ZAINO;

grant USAGE,
select
  on all SEQUENCES in SCHEMA public to app_ZAINO;



ALTER TABLE pagamento
ALTER COLUMN chave_pix TYPE BYTEA
USING chave_pix::BYTEA;

-- Exemplo usando um telefone fictício como chave PIX
--INSERT INTO pagamento (chave_pix)
--VALUES (pgp_sym_encrypt('51999999999', 'chave_secreta_do_sistema'));

-- Conferindo se gravou criptografado e se descriptografa corretamente
--SELECT 
--    id, 
--    chave_pix AS dado_bruto_criptografado,
--    pgp_sym_decrypt(chave_pix, 'chave_secreta_do_sistema') AS dado_legivel
--FROM pagamento;

--TRUNCATE TABLE pagamento RESTART IDENTITY;