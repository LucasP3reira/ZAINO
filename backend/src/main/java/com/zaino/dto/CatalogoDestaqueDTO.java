package com.zaino.dto;

/** Formatos de resposta do catálogo usados pela vitrine do frontend. */
public record CatalogoDestaqueDTO() {

    public record Loja(Long id, String nome, boolean fazFrete) {}

    public record Produto(Long idLoja, String nomeLoja, String nomeProduto,
                          Double precoProduto, String categoria) {}

    /** Item do catálogo completo (sem preço); "lojas" lista onde é vendido, se houver. */
    public record ProdutoCatalogo(Integer id, String nome, String categoria,
                                  String descricao, String lojas) {}
}
