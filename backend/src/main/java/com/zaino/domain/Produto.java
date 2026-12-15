package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Produto à venda: é um alimento OU um artesanato (ao menos um dos dois é obrigatório,
 * garantido pela constraint chk_produtos_ao_menos_um_tipo).
 */
@Entity
@Table(name = "produtos")
@Getter @Setter @NoArgsConstructor
public class Produto {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_alimento")
    private ProdutoAlimento alimento;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_artesanato")
    private Artesanato artesanato;
}
