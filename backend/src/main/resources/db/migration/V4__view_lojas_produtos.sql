-- V4: view com a consulta de lojas + produtos (versionada junto ao schema).
CREATE OR REPLACE VIEW vw_lojas_produtos AS
SELECT
  l.id        AS id_loja,
  l.nome      AS nome_loja,
  l.cep,
  l.faz_frete,
  COALESCE(pa.nome,  ar.nome)  AS nome_produto,
  COALESCE(pa.preco, ar.preco) AS preco_produto,
  CASE
    WHEN pa.id IS NOT NULL THEN 'Alimento'
    WHEN ar.id IS NOT NULL THEN 'Artesanato'
  END AS categoria
FROM lojas l
JOIN produtos p              ON l.id_produto   = p.id
LEFT JOIN produto_alimento pa ON p.id_alimento   = pa.id
LEFT JOIN artesanato ar       ON p.id_artesanato = ar.id;
