package com.zaino.service;

import com.zaino.domain.Freteiro;
import com.zaino.domain.Loja;
import com.zaino.dto.CotacaoFreteDTO;
import com.zaino.exception.RecursoNaoEncontradoException;
import com.zaino.exception.RequisicaoInvalidaException;
import com.zaino.repository.FreteiroRepository;
import com.zaino.repository.LojaRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class CalculadoraFreteService {

    private final LojaRepository lojaRepository;
    private final FreteiroRepository freteiroRepository;
    private final BrasilApiCepService cepService;

    public CalculadoraFreteService(LojaRepository lojaRepository,
                                   FreteiroRepository freteiroRepository,
                                   BrasilApiCepService cepService) {
        this.lojaRepository = lojaRepository;
        this.freteiroRepository = freteiroRepository;
        this.cepService = cepService;
    }

    public List<CotacaoFreteDTO> cotarFrete(Long idLoja, int quantidade, String cepDestino, boolean perecivel) {
        if (quantidade < 1) {
            throw new RequisicaoInvalidaException("A quantidade deve ser de pelo menos 1.");
        }

        Loja loja = lojaRepository.findById(idLoja)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Loja não encontrada: " + idLoja));

        double latOrigem, lonOrigem;
        if (loja.getLatitude() != null && loja.getLongitude() != null) {
            latOrigem = loja.getLatitude();
            lonOrigem = loja.getLongitude();
        } else {
            var orig = cepService.buscarCoordenadas(loja.getCep().toBigInteger().toString());
            latOrigem = orig.lat();
            lonOrigem = orig.lon();
            loja.setLatitude(latOrigem);
            loja.setLongitude(lonOrigem);
            lojaRepository.save(loja);
        }

        var dest = cepService.buscarCoordenadas(cepDestino);
        double distanciaKm = arredondar(calcularHaversineKm(latOrigem, lonOrigem, dest.lat(), dest.lon()) * 1.25);

        double fatorPerecivel = perecivel ? 1.15 : 1.0;
        double adicionalVolume = Math.max(0, quantidade - 1) * 1.50;

        List<CotacaoFreteDTO> opcoes = new ArrayList<>();

        opcoes.add(new CotacaoFreteDTO(
                "RETIRADA_LOCAL",
                null,
                "Retirada direto em " + loja.getNome(),
                distanciaKm,
                0.0,
                "Hoje (combinar horário)",
                perecivel
        ));

        if (Boolean.TRUE.equals(loja.getFazFrete()) && distanciaKm <= 35.0) {
            double valorProprio = arredondar((8.00 + (distanciaKm * 1.20) + adicionalVolume) * fatorPerecivel);
            opcoes.add(new CotacaoFreteDTO(
                    "ENTREGA_PROPRIA_LOJA",
                    null,
                    "Entrega Própria - " + loja.getNome(),
                    distanciaKm,
                    valorProprio,
                    perecivel ? "Mesmo dia (rota refrigerada/térmica)" : "Até 1 dia útil",
                    perecivel
            ));
        }

        for (Freteiro f : freteiroRepository.findAll()) {
            double raioMax = f.getRaioAtuacaoKm() != null ? f.getRaioAtuacaoKm() : 60.0;
            if (distanciaKm > raioMax) continue;
            if (perecivel && Boolean.FALSE.equals(f.getAceitaPerecivel())) continue;

            double tarifaKm = f.getValorPorKm() != null ? f.getValorPorKm() : 1.85;
            double valorFreteiro = arredondar((10.00 + (distanciaKm * tarifaKm) + adicionalVolume) * fatorPerecivel);
            String prazo = distanciaKm <= 25.0 ? "1 dia útil" : "2 dias úteis";

            opcoes.add(new CotacaoFreteDTO(
                    "FRETEIRO_PARCEIRO",
                    f.getId(),
                    f.getNome(),
                    distanciaKm,
                    valorFreteiro,
                    prazo,
                    perecivel
            ));
        }

        opcoes.sort(Comparator.comparingDouble(CotacaoFreteDTO::valorFrete));
        return opcoes;
    }

    private double calcularHaversineKm(double lat1, double lon1, double lat2, double lon2) {
        final double R = 6371.0;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    private double arredondar(double valor) {
        return Math.round(valor * 100.0) / 100.0;
    }
}