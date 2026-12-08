package com.zaino.repository;

import com.zaino.domain.Freteiro;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de Freteiro (CRUD, paginação e consultas derivadas). */
public interface FreteiroRepository extends JpaRepository<Freteiro, Long> { }
