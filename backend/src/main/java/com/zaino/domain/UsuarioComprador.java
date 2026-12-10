package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Cliente que realiza compras na plataforma. */
@Entity
@Table(name = "usuario_comprador")
@Getter @Setter @NoArgsConstructor
public class UsuarioComprador {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) // coluna GENERATED ALWAYS: nunca informar id
    private Long id;

    @Column(nullable = false) private String nome;
    @Column(nullable = false) private String email;
}
