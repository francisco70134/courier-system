package com.rapidocourier.servicio_paquetes.repository;

import com.rapidocourier.servicio_paquetes.entity.PaqueteEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface PaqueteRepository extends JpaRepository<PaqueteEntity, UUID> {

    boolean existsByCodigoRastreo(String codigoRastreo);

    @Query(value = """
            SELECT *
            FROM paquetes p
            WHERE (:estado IS NULL OR p.estado = CAST(:estado AS varchar))
              AND (:sucursal IS NULL OR LOWER(p.sucursal_origen) = LOWER(CAST(:sucursal AS varchar))
                   OR LOWER(p.sucursal_destino) = LOWER(CAST(:sucursal AS varchar)))
            """, nativeQuery = true)
    List<PaqueteEntity> buscarPorSucursalYEstado(
            @Param("sucursal") String sucursal,
            @Param("estado") String estado
    );

    @Query(value = """
        SELECT *
        FROM paquetes p
        WHERE LOWER(p.codigo_rastreo) LIKE LOWER(CONCAT('%', :texto, '%'))
           OR LOWER(p.descripcion) LIKE LOWER(CONCAT('%', :texto, '%'))
           OR LOWER(p.nombre_remitente) LIKE LOWER(CONCAT('%', :texto, '%'))
           OR LOWER(p.nombre_destinatario) LIKE LOWER(CONCAT('%', :texto, '%'))
           OR p.dni_remitente LIKE CONCAT('%', :texto, '%')
           OR p.dni_destinatario LIKE CONCAT('%', :texto, '%')
        """, nativeQuery = true)
    List<PaqueteEntity> buscarPorTexto(@Param("texto") String texto);
}