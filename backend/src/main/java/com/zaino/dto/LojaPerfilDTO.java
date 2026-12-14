package com.zaino.dto;

import java.util.List;

/** Dados públicos do perfil de uma loja. */
public record LojaPerfilDTO(Long id, String nome, String email, String contato,
                            boolean fazFrete, List<Produto> produtos) {

    public record Produto(String nome, String categoria) {}
}
