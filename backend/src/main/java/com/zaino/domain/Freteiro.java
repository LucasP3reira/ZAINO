package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Profissional/empresa responsável pelo transporte dos pedidos. */
@Entity
@Table(name = "freteiros")
@Getter @Setter @NoArgsConstructor
public class Freteiro {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) private String nome;
    @Column(nullable = false) private String email;
    @Column(nullable = false) private java.math.BigDecimal contato;
}
