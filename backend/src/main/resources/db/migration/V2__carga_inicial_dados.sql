-- V2: carga inicial (dados de exemplo).
-- * Só roda se o banco ainda estiver vazio (não duplica dados em ambiente existente).
-- * Não fixa IDs (colunas são GENERATED ALWAYS): relacionamentos por subselect.
-- * chave_pix é criptografada com pgcrypto. A chave de criptografia NÃO fica
--   no código: vem do placeholder ${chave_criptografia} (variável PIX_ENCRYPTION_KEY).

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM produto_alimento)
     OR EXISTS (SELECT 1 FROM lojas)
     OR EXISTS (SELECT 1 FROM pagamento) THEN
    RAISE NOTICE 'Carga inicial ignorada: já existem dados.';
    RETURN;
  END IF;

  -- Compradores
  INSERT INTO usuario_comprador (nome, email) VALUES
    ('Ana Souza',    'ana.souza@example.com'),
    ('Bruno Lima',   'bruno.lima@example.com'),
    ('Carla Mendes', 'carla.mendes@example.com');

  -- Freteiros
  INSERT INTO freteiros (nome, email, contato) VALUES
    ('Transportes Gaúcho', 'contato@gaucho.example.com',   5551988880001),
    ('Entrega Rápida RS',  'contato@rapidors.example.com', 5551988880002);

  -- Catálogo: alimentos
  INSERT INTO produto_alimento (nome, preco, descricao, perecivel) VALUES
    ('Pão de queijo (500g)',        18.90, 'Congelado, pronto para assar', TRUE),
    ('Geleia de morango artesanal', 14.50, 'Pote de 300g',                 FALSE),
    ('Café em grãos (250g)',        29.90, 'Torra média',                  FALSE);

  -- Catálogo: artesanato
  INSERT INTO artesanato (nome, preco, descricao) VALUES
    ('Cuia de chimarrão decorada', 45.00, 'Porongo com acabamento manual'),
    ('Vaso de cerâmica',           62.50, NULL),
    ('Cesta de vime',              38.00, 'Tamanho médio');

  -- Produtos: cada um referencia um alimento OU um artesanato
  -- (o CHECK chk_produtos_ao_menos_um_tipo exige ao menos um dos dois).
  INSERT INTO produtos (id_alimento)
    SELECT id FROM produto_alimento;

  INSERT INTO produtos (id_artesanato)
    SELECT id FROM artesanato;

  -- Lojas (um mesmo produto pode estar em N lojas)
  INSERT INTO lojas (nome, email, contato, id_produto, faz_frete, cep)
  SELECT 'Empório do Sul', 'contato@emporiosul.example.com', 5551999990001, p.id, TRUE, 93260000
  FROM produtos p JOIN produto_alimento a ON a.id = p.id_alimento
  WHERE a.nome = 'Pão de queijo (500g)';

  INSERT INTO lojas (nome, email, contato, id_produto, faz_frete, cep)
  SELECT 'Empório do Sul - Filial', 'filial@emporiosul.example.com', 5551999990003, p.id, NULL, 90010000
  FROM produtos p JOIN produto_alimento a ON a.id = p.id_alimento
  WHERE a.nome = 'Pão de queijo (500g)';

  INSERT INTO lojas (nome, email, contato, id_produto, faz_frete, cep)
  SELECT 'Casa do Artesão', 'contato@casaartesao.example.com', 5551999990002, p.id, FALSE, 93270000
  FROM produtos p JOIN artesanato ar ON ar.id = p.id_artesanato
  WHERE ar.nome = 'Cuia de chimarrão decorada';

  INSERT INTO lojas (nome, email, contato, id_produto, faz_frete, cep)
  SELECT 'Cerâmica Vale', 'contato@ceramicavale.example.com', 5551999990004, p.id, TRUE, 93280000
  FROM produtos p JOIN artesanato ar ON ar.id = p.id_artesanato
  WHERE ar.nome = 'Vaso de cerâmica';

  -- Pagamento (chave PIX criptografada) + carrinho.
  -- A criptografia usa salt aleatório, então não dá para localizar o pagamento
  -- pela chave: usamos CTE com RETURNING para obter o id gerado.
  WITH novo_pagamento AS (
    INSERT INTO pagamento (chave_pix)
    VALUES (pgp_sym_encrypt('ana.souza@example.com', '${chave_criptografia}'))
    RETURNING id
  )
  INSERT INTO carrinho (total, num_itens, valor_frete, id_pagamento)
  SELECT 64.90, 2, 12.00, id FROM novo_pagamento;

  WITH novo_pagamento AS (
    INSERT INTO pagamento (chave_pix)
    VALUES (pgp_sym_encrypt('+5551988887777', '${chave_criptografia}'))
    RETURNING id
  )
  INSERT INTO carrinho (total, num_itens, valor_frete, id_pagamento)
  SELECT 29.90, 1, 0.00, id FROM novo_pagamento;
END $$;
