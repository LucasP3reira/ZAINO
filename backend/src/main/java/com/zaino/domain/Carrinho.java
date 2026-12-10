package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Carrinho de compras com totais, frete e pagamento. */
@Entity
@Table(name = "carrinho")
@Getter @Setter @NoArgsConstructor
public class Carrinho {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false) private Double total;

    @Column(name = "num_itens", nullable = false)
    private java.math.BigDecimal numItens;

    @Column(name = "valor_frete", nullable = false)
    private Double valorFrete;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_pagamento", nullable = false)
    private Pagamento pagamento;
    @Column(name = "id_usuario")
    private Long idUsuario;

    @Column(name = "cep_destino")
    private java.math.BigDecimal cepDestino;

    @Column(name = "status")
    private String status;
}
