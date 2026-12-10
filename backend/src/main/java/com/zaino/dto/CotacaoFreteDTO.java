package com.zaino.dto;

public record CotacaoFreteDTO(
        String modalidade,
        Long idFreteiro,
        String nomeTransportador,
        double distanciaKm,
        double valorFrete,
        String prazoEstimado,
        boolean avisaPerecivel
) {}