package com.rapidocourier.servicio_catalogo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CategoriaRepository
        extends JpaRepository<CategoriaEntity, UUID> {

    boolean existsByNombre(String nombre);
}