package com.zaino.repository;

import com.zaino.domain.UsuarioComprador;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acesso a dados de UsuarioComprador (CRUD, paginação e consultas derivadas). */
public interface UsuarioCompradorRepository extends JpaRepository<UsuarioComprador, Long> { }
