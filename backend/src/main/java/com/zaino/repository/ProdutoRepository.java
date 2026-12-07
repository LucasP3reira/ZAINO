package com.zaino.repository;

import com.zaino.domain.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de Produto (CRUD, paginação e consultas derivadas). */
public interface ProdutoRepository extends JpaRepository<Produto, Integer> { }
