package com.zaino.repository.projection;

/** Item do catálogo (alimento ou artesanato), com as lojas que o vendem (se houver). */
public interface ProdutoCatalogoView {
    Integer getId();
    String getNome();
    String getCategoria();
    String getDescricao();
    String getLojas();
}
