package com.zaino.repository;

import com.zaino.domain.Artesanato;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de Artesanato (CRUD, paginação e consultas derivadas). */
public interface ArtesanatoRepository extends JpaRepository<Artesanato, Integer> { }
