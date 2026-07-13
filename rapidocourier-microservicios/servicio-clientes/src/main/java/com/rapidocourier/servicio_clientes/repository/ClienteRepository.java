package com.rapidocourier.servicio_clientes.repository;

import com.rapidocourier.servicio_clientes.entity.ClienteEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ClienteRepository extends JpaRepository<ClienteEntity, UUID> {

    Optional<ClienteEntity> findByDni(String dni);

    boolean existsByEmail(String email);
    boolean existsByDni(String dni);
}