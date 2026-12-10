# ZAINO – backend

Spring Boot 3 (Java 21) + PostgreSQL + Flyway.

## Estrutura
```
backend/
├── pom.xml
├── .env.example                  -> copie para .env
├── db-admin/                     -> scripts de DBA (fora do Flyway)
│   ├── criar_usuario_app.sql
│   └── sugestoes_schema.sql
├── .vscode/                      -> launch, settings, extensões recomendadas
└── src/main
    ├── java/com/zaino
    │   ├── ZainoApplication.java
    │   ├── MigrationSmokeRunner.java   (perfil dev: confere a carga)
    │   ├── domain/       entidades JPA
    │   ├── repository/   Spring Data (+ projection/)
    │   └── service/      PagamentoService (criptografia da chave PIX)
    └── resources
        ├── application.yml
        └── db/migration/ V1..V5 (Flyway)
```

## Pré-requisitos
JDK 21, Maven 3.9+, PostgreSQL com banco `postgres`, extensões Java e Spring Boot do VS Code.

## Primeira execução
1. Como DBA (uma vez): `psql -d postgres -v senha='SENHA_FORTE' -f db-admin/criar_usuario_app.sql`
2. `cp .env.example .env` e preencha as variáveis.
3. VS Code: **Run and Debug → "ZAINO backend (dev)"**.
   Pelo terminal: carregue o `.env` (`set -a; source .env; set +a`) e rode
   `mvn spring-boot:run -Dspring-boot.run.profiles=dev`.

O Flyway aplica as migrations pendentes ao subir. Em banco já existente sem histórico,
a V1 é pulada (baseline) e só V2+ são aplicadas.

## Versionamento do banco
Nunca edite uma migration já aplicada: crie `V6__descricao.sql`, `V7__...` etc.
