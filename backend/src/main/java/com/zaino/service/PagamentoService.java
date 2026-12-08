package com.zaino.service;

import com.zaino.repository.PagamentoRepository;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Regras de pagamento. Centraliza o uso da chave de criptografia para que
 * nenhuma outra camada precise conhecê-la.
 */
@Service
public class PagamentoService {

    private final PagamentoRepository repository;
    private final String segredo;

    public PagamentoService(PagamentoRepository repository,
                            @Value("${app.pix-encryption-key}") String segredo) {
        this.repository = repository;
        this.segredo = segredo;
    }

    /** Registra um pagamento com a chave PIX criptografada; devolve o id gerado. */
    @Transactional
    public Long registrar(String chavePix) {
        return repository.inserirCriptografado(chavePix, segredo);
    }

    /** Recupera a chave PIX em texto claro (use apenas quando realmente necessário). */
    @Transactional(readOnly = true)
    public Optional<String> obterChavePix(Long idPagamento) {
        return repository.buscarChaveDescriptografada(idPagamento, segredo);
    }
}
