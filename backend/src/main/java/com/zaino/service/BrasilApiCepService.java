package com.zaino.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import java.util.Map;

@Service
public class BrasilApiCepService {

    private final RestClient restClient = RestClient.create("https://brasilapi.com.br/api/cep/v2/");

    public record CoordenadasCep(String cep, String cidade, double lat, double lon) {}

    @SuppressWarnings("unchecked")
    public CoordenadasCep buscarCoordenadas(String cepNumerico) {
        String cepLimpo = String.format("%08d", Long.parseLong(cepNumerico.replaceAll("\\D", "")));
        try {
            Map<String, Object> resposta = restClient.get()
                    .uri(cepLimpo)
                    .retrieve()
                    .body(Map.class);

            if (resposta != null && resposta.get("location") instanceof Map<?, ?> loc
                    && loc.get("coordinates") instanceof Map<?, ?> coords
                    && coords.get("latitude") != null && coords.get("longitude") != null) {
                double lat = Double.parseDouble(coords.get("latitude").toString());
                double lon = Double.parseDouble(coords.get("longitude").toString());
                String cidade = String.valueOf(resposta.getOrDefault("city", "RS"));
                return new CoordenadasCep(cepLimpo, cidade, lat, lon);
            }
        } catch (Exception ignored) {
        }
        return fallbackPorFaixaCepRs(cepLimpo);
    }

    private CoordenadasCep fallbackPorFaixaCepRs(String cep) {
        int prefixo = Integer.parseInt(cep.substring(0, 3));
        if (prefixo >= 900 && prefixo <= 919) return new CoordenadasCep(cep, "Porto Alegre", -30.0346, -51.2177);
        if (prefixo >= 920 && prefixo <= 924) return new CoordenadasCep(cep, "Canoas", -29.9178, -51.1836);
        if (prefixo >= 930 && prefixo <= 931) return new CoordenadasCep(cep, "São Leopoldo", -29.7604, -51.1472);
        if (prefixo == 932) return new CoordenadasCep(cep, "Sapucaia do Sul", -29.8276, -51.1450);
        if (prefixo >= 933 && prefixo <= 935) return new CoordenadasCep(cep, "Novo Hamburgo", -29.6875, -51.1328);
        return new CoordenadasCep(cep, "Região Metropolitana RS", -29.8520, -51.1840);
    }
}