package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Item de catálogo do tipo alimento (possui flag de perecibilidade). */
@Entity
@Table(name = "produto_alimento")
@Getter @Setter @NoArgsConstructor
public class ProdutoAlimento {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false) private String nome;
    @Column(nullable = false) private Double preco;
    private String descricao;
    @Column(nullable = false) private Boolean perecivel;
}
