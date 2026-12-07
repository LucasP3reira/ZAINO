package com.zaino.repository;

import com.zaino.domain.ProdutoAlimento;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de ProdutoAlimento (CRUD, paginação e consultas derivadas). */
public interface ProdutoAlimentoRepository extends JpaRepository<ProdutoAlimento, Integer> { }
