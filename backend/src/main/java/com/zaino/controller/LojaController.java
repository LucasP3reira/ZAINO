package com.zaino.controller;

import com.zaino.domain.Loja;
import com.zaino.dto.LojaPerfilDTO;
import com.zaino.exception.RecursoNaoEncontradoException;
import com.zaino.repository.LojaRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Perfil individual de cada loja. */
@RestController
@RequestMapping("/api/lojas")
@CrossOrigin(origins = "*")
public class LojaController {

    private final LojaRepository lojaRepository;

    public LojaController(LojaRepository lojaRepository) {
        this.lojaRepository = lojaRepository;
    }

    @GetMapping("/{id}")
    public LojaPerfilDTO perfil(@PathVariable Long id) {
        Loja loja = lojaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Loja não encontrada: " + id));

        List<LojaPerfilDTO.Produto> produtos = lojaRepository.listarProdutosDaLoja(id).stream()
                .map(v -> new LojaPerfilDTO.Produto(v.getNomeProduto(), v.getCategoria()))
                .toList();

        return new LojaPerfilDTO(loja.getId(), loja.getNome(), loja.getEmail(),
                loja.getContato().toBigInteger().toString(),
                Boolean.TRUE.equals(loja.getFazFrete()), produtos);
    }
}
