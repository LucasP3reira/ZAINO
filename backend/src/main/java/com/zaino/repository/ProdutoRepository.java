package com.zaino.repository;

import com.zaino.domain.Produto;
import com.zaino.repository.projection.ProdutoCatalogoView;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

/** Acesso a dados de Produto (CRUD, paginação e consultas derivadas). */
public interface ProdutoRepository extends JpaRepository<Produto, Integer> {

    /**
     * Catálogo completo: todos os alimentos e artesanatos cadastrados, mesmo os que
     * ainda não estão em nenhuma loja (nesse caso "lojas" vem nulo).
     */
    @Query(value = """
            SELECT 'Alimento' AS "categoria", a.id AS "id", a.nome AS "nome",
                   a.descricao AS "descricao", string_agg(DISTINCT l.nome, ', ') AS "lojas"
            FROM produto_alimento a
            LEFT JOIN produtos p ON p.id_alimento = a.id
            LEFT JOIN lojas l ON l.id_produto = p.id
            GROUP BY a.id, a.nome, a.descricao
            UNION ALL
            SELECT 'Artesanato', ar.id, ar.nome, ar.descricao, string_agg(DISTINCT l.nome, ', ')
            FROM artesanato ar
            LEFT JOIN produtos p ON p.id_artesanato = ar.id
            LEFT JOIN lojas l ON l.id_produto = p.id
            GROUP BY ar.id, ar.nome, ar.descricao
            ORDER BY "nome"
            """, nativeQuery = true)
    List<ProdutoCatalogoView> listarCatalogoCompleto();
}
