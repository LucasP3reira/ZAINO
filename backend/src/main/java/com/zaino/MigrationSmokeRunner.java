package com.zaino;

import com.zaino.domain.Pagamento;
import com.zaino.repository.*;
import com.zaino.service.PagamentoService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/**
 * Executa só no perfil "dev". Após as migrations, confere a contagem de
 * registros,
 * a view e a descriptografia da chave PIX (sem imprimir a chave).
 */
@Component
@Profile("dev")
public class MigrationSmokeRunner implements CommandLineRunner {

        private static final Logger log = LoggerFactory.getLogger(MigrationSmokeRunner.class);

        private final UsuarioCompradorRepository usuarios;
        private final FreteiroRepository freteiros;
        private final ProdutoAlimentoRepository alimentos;
        private final ArtesanatoRepository artesanatos;
        private final ProdutoRepository produtos;
        private final LojaRepository lojas;
        private final PagamentoRepository pagamentos;
        private final CarrinhoRepository carrinhos;
        private final PagamentoService pagamentoService;

        public MigrationSmokeRunner(UsuarioCompradorRepository usuarios, FreteiroRepository freteiros,
                        ProdutoAlimentoRepository alimentos, ArtesanatoRepository artesanatos,
                        ProdutoRepository produtos, LojaRepository lojas,
                        PagamentoRepository pagamentos, CarrinhoRepository carrinhos,
                        PagamentoService pagamentoService) {
                this.usuarios = usuarios;
                this.freteiros = freteiros;
                this.alimentos = alimentos;
                this.artesanatos = artesanatos;
                this.produtos = produtos;
                this.lojas = lojas;
                this.pagamentos = pagamentos;
                this.carrinhos = carrinhos;
                this.pagamentoService = pagamentoService;
        }

        @Override
        public void run(String... args) {
                log.info("usuario_comprador={} freteiros={} alimentos={} artesanatos={}",
                                usuarios.count(), freteiros.count(), alimentos.count(), artesanatos.count());
                log.info("produtos={} lojas={} pagamentos={} carrinhos={}",
                                produtos.count(), lojas.count(), pagamentos.count(), carrinhos.count());
                log.info("view vw_lojas_produtos: {} linhas", lojas.listarLojasComProdutos().size());

                pagamentos.findAll().stream().map(Pagamento::getId).findFirst()
                                .ifPresent(id -> log.info("descriptografia da chave PIX (pagamento {}): {}", id,
                                                pagamentoService.obterChavePix(id).isPresent() ? "OK" : "FALHOU"));
        }
}
