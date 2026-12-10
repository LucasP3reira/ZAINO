package com.zaino.domain;

import jakarta.persistence.*;
import lombok
        .Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Loja vendedora. Um produto pode estar em N lojas. */
@Entity
@Table(name = "lojas")
@Getter @Setter @NoArgsConstructor
public class Loja {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) private String nome;
    @Column(nullable = false) private String email;
    @Column(nullable = false) private java.math.BigDecimal contato;

    /**
     * Mapeado como Long (e não @ManyToOne): no banco lojas.id_produto é BIGINT
     * e produtos.id é INTEGER; um relacionamento JPA faria o Hibernate
     * (ddl-auto=validate) rejeitar a diferença de tipos. Veja db-admin/sugestoes_schema.sql.
     */
    @Column(name = "id_produto", nullable = false)
    private Long idProduto;

    @Column(name = "faz_frete")
    private Boolean fazFrete;

    @Column(nullable = false) private java.math.BigDecimal cep;
    @Column(name = "latitude")
    private Double latitude;

    @Column(name = "longitude")
    private Double longitude;
}
