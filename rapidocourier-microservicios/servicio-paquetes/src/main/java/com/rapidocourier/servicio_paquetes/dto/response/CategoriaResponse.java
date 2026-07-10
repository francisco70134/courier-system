package com.rapidocourier.servicio_paquetes.dto.response;

import java.util.UUID;

public class CategoriaResponse {

    private UUID id;
    private String nombre;

    public CategoriaResponse(UUID id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    public UUID getId() { return id; }
    public String getNombre() { return nombre; }
}