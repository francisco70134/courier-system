package com.rapidocourier.servicio_paquetes.entity;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "categorias")
public class CategoriaEntity {

    @Id
    private UUID id;

    @Column(nullable = false)
    private String nombre;

    public CategoriaEntity() {
    }

    public CategoriaEntity(UUID id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    public UUID getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }
}