package com.zaino.controller;

import com.zaino.dto.CatalogoDestaqueDTO;
import com.zaino.exception.RequisicaoInvalidaException;
import com.zaino.repository.LojaRepository;
import com.zaino.repository.ProdutoRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Endpoints de leitura do catálogo para a página inicial e as páginas de categoria. */
@RestController
@RequestMapping("/api/catalogo")
@CrossOrigin(origins = "*")
public class CatalogoController {

    private final LojaRepository lojaRepository;
    private final ProdutoRepository produtoRepository;

    public CatalogoController(LojaRepository lojaRepository, ProdutoRepository produtoRepository) {
        this.lojaRepository = lojaRepository;
        this.produtoRepository = produtoRepository;
    }

    /** Lojas em destaque (por enquanto, as 6 primeiras cadastradas). */
    @GetMapping("/lojas-destaque")
    public List<CatalogoDestaqueDTO.Loja> lojasDestaque() {
        return lojaRepository.findAll().stream()
                .limit(6)
                .map(l -> new CatalogoDestaqueDTO.Loja(
                        l.getId(), l.getNome(), Boolean.TRUE.equals(l.getFazFrete())))
                .toList();
    }

    /** Produtos em destaque, lidos da view vw_lojas_produtos (somente os que estão em lojas). */
    @GetMapping("/produtos-destaque")
    public List<CatalogoDestaqueDTO.Produto> produtosDestaque() {
        return lojaRepository.listarLojasComProdutos().stream()
                .map(v -> new CatalogoDestaqueDTO.Produto(
                        v.getIdLoja(), v.getNomeLoja(), v.getNomeProduto(),
                        v.getPrecoProduto(), v.getCategoria()))
                .toList();
    }

    /**
     * Catálogo completo. Filtro opcional: ?categoria=Alimento ou ?categoria=Artesanato.
     */
    @GetMapping("/produtos")
    public List<CatalogoDestaqueDTO.ProdutoCatalogo> produtos(
            @RequestParam(required = false) String categoria) {
        if (categoria != null && !categoria.equals("Alimento") && !categoria.equals("Artesanato")) {
            throw new RequisicaoInvalidaException("Categoria inválida. Use Alimento ou Artesanato.");
        }
        return produtoRepository.listarCatalogoCompleto().stream()
                .filter(v -> categoria == null || categoria.equals(v.getCategoria()))
                .map(v -> new CatalogoDestaqueDTO.ProdutoCatalogo(
                        v.getId(), v.getNome(), v.getCategoria(), v.getDescricao(), v.getLojas()))
                .toList();
    }
}
