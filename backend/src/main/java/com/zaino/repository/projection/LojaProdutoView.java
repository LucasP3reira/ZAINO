package com.zaino.repository.projection;

import java.math.BigDecimal;

/** Projeção somente-leitura da view vw_lojas_produtos (migration V4). */
public interface LojaProdutoView {
    Long getIdLoja();
    String getNomeLoja();
    BigDecimal getCep();
    Boolean getFazFrete();
    String getNomeProduto();
    Double getPrecoProduto();
    String getCategoria();
}
