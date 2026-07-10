package com.rapidocourier.servicio_paquetes.repository;

import com.rapidocourier.servicio_paquetes.entity.CategoriaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CategoriaRepository extends JpaRepository<CategoriaEntity, UUID> {
}