package com.zaino.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Pagamento. A chave PIX é guardada CRIPTOGRAFADA (bytea, pgcrypto).
 * Não preencha este campo diretamente: use PagamentoService, que criptografa no banco.
 */
@Entity
@Table(name = "pagamento")
@Getter @Setter @NoArgsConstructor
public class Pagamento {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "chave_pix", nullable = false)
    private byte[] chavePix;
}
