package com.zaino.controller;

import com.zaino.dto.CotacaoFreteDTO;
import com.zaino.service.CalculadoraFreteService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/frete")
@CrossOrigin(origins = "*")
public class FreteController {

    private final CalculadoraFreteService calculadoraFreteService;

    public FreteController(CalculadoraFreteService calculadoraFreteService) {
        this.calculadoraFreteService = calculadoraFreteService;
    }

    @GetMapping("/cotar")
    public List<CotacaoFreteDTO> cotar(
            @RequestParam Long idLoja,
            @RequestParam(defaultValue = "1") int quantidade,
            @RequestParam String cepDestino,
            @RequestParam(defaultValue = "false") boolean perecivel) {
        return calculadoraFreteService.cotarFrete(idLoja, quantidade, cepDestino, perecivel);
    }
}