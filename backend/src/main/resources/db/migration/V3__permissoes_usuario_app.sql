-- V3: permissões do usuário da aplicação (app_ZAINO; o Postgres grava em minúsculas).
-- O Flyway roda com um usuário dono do schema (DDL); a aplicação usa app_zaino (só DML).
-- A criação do usuário/senha NÃO fica aqui (evita senha no Git): veja db-admin/criar_usuario_app.sql.

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_zaino') THEN
    GRANT USAGE ON SCHEMA public TO app_zaino;
    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app_zaino;
    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO app_zaino;

    -- Objetos criados por migrations futuras já nascem com as permissões.
    ALTER DEFAULT PRIVILEGES IN SCHEMA public
      GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_zaino;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public
      GRANT USAGE, SELECT ON SEQUENCES TO app_zaino;

    -- A aplicação não precisa (nem deve) mexer no histórico de migrations.
    IF to_regclass('public.flyway_schema_history') IS NOT NULL THEN
      REVOKE ALL ON flyway_schema_history FROM app_zaino;
    END IF;
  ELSE
    RAISE NOTICE 'Role app_zaino não existe; permissões ignoradas.';
  END IF;
END $$;
