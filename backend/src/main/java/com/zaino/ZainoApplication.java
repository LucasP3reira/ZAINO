package com.zaino;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Ponto de entrada da aplicação.
 * Ao iniciar, o Spring executa o Flyway ANTES do JPA: o banco é migrado
 * (schema + carga de dados) e só então as entidades são validadas.
 */
@SpringBootApplication
public class ZainoApplication {
    public static void main(String[] args) {
        SpringApplication.run(ZainoApplication.class, args);
    }
}
