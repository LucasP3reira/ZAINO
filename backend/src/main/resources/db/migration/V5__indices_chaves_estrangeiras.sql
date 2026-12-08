-- V5: o PostgreSQL não indexa FKs automaticamente. Sem índice, JOINs e o
-- ON DELETE CASCADE/SET NULL fazem varredura completa da tabela filha.
CREATE INDEX IF NOT EXISTS idx_lojas_id_produto        ON lojas (id_produto);
CREATE INDEX IF NOT EXISTS idx_produtos_id_alimento    ON produtos (id_alimento);
CREATE INDEX IF NOT EXISTS idx_produtos_id_artesanato  ON produtos (id_artesanato);
CREATE INDEX IF NOT EXISTS idx_carrinho_id_pagamento   ON carrinho (id_pagamento);
