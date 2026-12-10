package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Item de catálogo do tipo artesanato. */
@Entity
@Table(name = "artesanato")
@Getter @Setter @NoArgsConstructor
public class Artesanato {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false) private String nome;
    @Column(nullable = false) private Double preco;
    private String descricao;
}
