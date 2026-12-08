-- Execute UMA vez, como superusuário/DBA, FORA do Flyway:
--   psql -d postgres -v senha='SENHA_FORTE_AQUI' -f db-admin/criar_usuario_app.sql
-- A senha vem pela linha de comando: nunca a escreva neste arquivo nem no Git.
CREATE ROLE app_zaino LOGIN PASSWORD :'senha';
GRANT CONNECT ON DATABASE postgres TO app_zaino;
-- As permissões nas tabelas são concedidas pela migration V3.
