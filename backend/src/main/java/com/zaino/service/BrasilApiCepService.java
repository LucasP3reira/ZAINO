package com.zaino.service;

import com.zaino.exception.RequisicaoInvalidaException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

/** Converte CEP em coordenadas (BrasilAPI), com timeout e validação da área atendida (RS). */
@Service
public class BrasilApiCepService {

    private static final Logger log = LoggerFactory.getLogger(BrasilApiCepService.class);
    private static final int TIMEOUT_MS = 3000;

    private final RestClient restClient;

    public BrasilApiCepService() {
        // Sem timeout, uma BrasilAPI lenta travaria a tela indefinidamente.
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(TIMEOUT_MS);
        factory.setReadTimeout(TIMEOUT_MS);
        this.restClient = RestClient.builder()
                .baseUrl("https://brasilapi.com.br/api/cep/v2/")
                .requestFactory(factory)
                .build();
    }

    public record CoordenadasCep(String cep, String cidade, double lat, double lon) {}

    @SuppressWarnings("unchecked")
    public CoordenadasCep buscarCoordenadas(String cepInformado) {
        String cep = normalizar(cepInformado);
        int prefixo = Integer.parseInt(cep.substring(0, 3));

        // CEPs do Rio Grande do Sul vão de 90000-000 a 99999-999.
        if (prefixo < 900) {
            throw new RequisicaoInvalidaException(
                    "CEP fora do Rio Grande do Sul. No momento atendemos apenas o RS.");
        }

        try {
            Map<String, Object> resposta = restClient.get()
                    .uri(cep)
                    .retrieve()
                    .body(Map.class);

            if (resposta != null && resposta.get("location") instanceof Map<?, ?> loc
                    && loc.get("coordinates") instanceof Map<?, ?> coords
                    && coords.get("latitude") != null && coords.get("longitude") != null) {
                double lat = Double.parseDouble(coords.get("latitude").toString());
                double lon = Double.parseDouble(coords.get("longitude").toString());
                String cidade = String.valueOf(resposta.getOrDefault("city", "RS"));
                return new CoordenadasCep(cep, cidade, lat, lon);
            }
        } catch (Exception e) {
            log.warn("BrasilAPI sem resposta útil para o CEP {}: {}", cep, e.getMessage());
        }
        return aproximarPorFaixa(cep, prefixo);
    }

    /** Aceita 7 ou 8 dígitos (CEPs iniciados em 0 perdem o zero quando guardados como número). */
    private String normalizar(String cepInformado) {
        String digitos = cepInformado == null ? "" : cepInformado.replaceAll("\\D", "");
        if (digitos.length() < 7 || digitos.length() > 8) {
            throw new RequisicaoInvalidaException("CEP inválido. Informe os 8 dígitos.");
        }
        return String.format("%08d", Long.parseLong(digitos));
    }

    /**
     * Plano B quando a BrasilAPI não devolve coordenadas: aproxima pela faixa do CEP,
     * apenas para a Grande Porto Alegre. Fora dela, recusa em vez de inventar uma distância.
     */
    private CoordenadasCep aproximarPorFaixa(String cep, int prefixo) {
        if (prefixo <= 919) return new CoordenadasCep(cep, "Porto Alegre", -30.0346, -51.2177);
        if (prefixo >= 920 && prefixo <= 924) return new CoordenadasCep(cep, "Canoas", -29.9178, -51.1836);
        if (prefixo >= 930 && prefixo <= 931) return new CoordenadasCep(cep, "São Leopoldo", -29.7604, -51.1472);
        if (prefixo == 932) return new CoordenadasCep(cep, "Sapucaia do Sul", -29.8276, -51.1450);
        if (prefixo >= 933 && prefixo <= 935) return new CoordenadasCep(cep, "Novo Hamburgo", -29.6875, -51.1328);
        throw new RequisicaoInvalidaException(
                "Não foi possível localizar esse CEP agora. Tente um CEP da Grande Porto Alegre ou repita em instantes.");
    }
}
