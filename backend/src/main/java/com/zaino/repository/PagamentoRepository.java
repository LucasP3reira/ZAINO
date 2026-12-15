package com.zaino.repository;

import com.zaino.domain.Pagamento;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

/** Acesso a Pagamento. A (de)criptografia da chave PIX é feita pelo PostgreSQL (pgcrypto). */
public interface PagamentoRepository extends JpaRepository<Pagamento, Long> {

    /** Insere criptografando a chave no banco e devolve o id gerado. */
    @Query(value = """
            INSERT INTO pagamento (chave_pix)
            VALUES (pgp_sym_encrypt(CAST(:chave AS text), CAST(:segredo AS text)))
            RETURNING id
            """, nativeQuery = true)
    Long inserirCriptografado(@Param("chave") String chave, @Param("segredo") String segredo);

    /** Lê a chave PIX descriptografada. */
    @Query(value = """
            SELECT pgp_sym_decrypt(chave_pix, CAST(:segredo AS text))
            FROM pagamento WHERE id = :id
            """, nativeQuery = true)
    Optional<String> buscarChaveDescriptografada(@Param("id") Long id, @Param("segredo") String segredo);
}
