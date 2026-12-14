package com.zaino.exception;

/** Lançada quando os dados enviados são inválidos (vira HTTP 400). */
public class RequisicaoInvalidaException extends RuntimeException {
    public RequisicaoInvalidaException(String mensagem) {
        super(mensagem);
    }
}
