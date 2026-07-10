package com.rapidocourier.servicio_paquetes.repository;

import com.rapidocourier.servicio_paquetes.entity.HistorialEstadoEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface HistorialEstadoRepository extends JpaRepository<HistorialEstadoEntity, UUID> {

    List<HistorialEstadoEntity> findByPaqueteIdOrderByFechaCambioAsc(UUID paqueteId);
}