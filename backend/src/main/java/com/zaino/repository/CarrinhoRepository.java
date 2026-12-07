package com.zaino.repository;

import com.zaino.domain.Carrinho;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de Carrinho (CRUD, paginação e consultas derivadas). */
public interface CarrinhoRepository extends JpaRepository<Carrinho, Integer> { }
