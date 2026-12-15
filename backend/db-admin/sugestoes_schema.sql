-- SUGESTÕES (NÃO são executadas pelo Flyway: estão fora de db/migration).
-- Se concordar, copie para src/main/resources/db/migration como V6__...sql.

-- 1) ON DELETE SET NULL x CHECK em produtos: se um produto referencia SÓ um alimento
--    e esse alimento é apagado, o SET NULL deixaria os dois campos nulos e violaria
--    chk_produtos_ao_menos_um_tipo -> o DELETE do alimento falha. Opções:
--    (a) manter assim (o alimento não pode ser apagado enquanto houver produto dependente), ou
--    (b) trocar o SET NULL por CASCADE (apagar o alimento apaga o produto e, em cascata, as lojas):
-- ALTER TABLE produtos DROP CONSTRAINT fk_produtos_alimento;
-- ALTER TABLE produtos ADD CONSTRAINT fk_produtos_alimento
--   FOREIGN KEY (id_alimento) REFERENCES produto_alimento (id) ON DELETE CASCADE;
-- (idem para fk_produtos_artesanato)

-- 2) Tipos diferentes na FK: lojas.id_produto é BIGINT e produtos.id é INTEGER.
--    Funciona no Postgres, mas convém alinhar:
-- ALTER TABLE lojas ALTER COLUMN id_produto TYPE INTEGER;

-- 3) cep/contato como NUMERIC perdem zeros à esquerda (CEP 01001000 vira 1001000).
--    Considere VARCHAR(8) para cep.
