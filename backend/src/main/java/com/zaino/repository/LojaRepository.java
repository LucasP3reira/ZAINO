package com.zaino.repository;

import com.zaino.domain.Loja;
import com.zaino.repository.projection.LojaProdutoView;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

/** Acesso a dados de Loja (CRUD e consultas de lojas com seus produtos). */
public interface LojaRepository extends JpaRepository<Loja, Long> {

    /** Lê a view vw_lojas_produtos (aliases entre aspas para casar com os getters). */
    @Query(value = """
            SELECT id_loja AS "idLoja", nome_loja AS "nomeLoja", cep AS "cep",
                   faz_frete AS "fazFrete", nome_produto AS "nomeProduto",
                   preco_produto AS "precoProduto", categoria AS "categoria"
            FROM vw_lojas_produtos
            """, nativeQuery = true)
    List<LojaProdutoView> listarLojasComProdutos();

    /** Produtos de uma loja específica. */
    @Query(value = """
            SELECT id_loja AS "idLoja", nome_loja AS "nomeLoja", cep AS "cep",
                   faz_frete AS "fazFrete", nome_produto AS "nomeProduto",
                   preco_produto AS "precoProduto", categoria AS "categoria"
            FROM vw_lojas_produtos
            WHERE id_loja = :id
            """, nativeQuery = true)
    List<LojaProdutoView> listarProdutosDaLoja(@Param("id") Long id);
}
