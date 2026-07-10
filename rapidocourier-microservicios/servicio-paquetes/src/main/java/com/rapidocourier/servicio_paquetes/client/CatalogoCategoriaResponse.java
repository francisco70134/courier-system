package com.rapidocourier.servicio_paquetes.client;

import java.util.UUID;

public class CatalogoCategoriaResponse {

    private UUID id;
    private String nombre;
    private String descripcion;

    public UUID getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }
}