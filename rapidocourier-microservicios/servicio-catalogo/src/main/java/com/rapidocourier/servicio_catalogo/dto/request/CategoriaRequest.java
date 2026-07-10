package com.rapidocourier.servicio_catalogo.dto.request;

import jakarta.validation.constraints.NotBlank;

public class CategoriaRequest {

    @NotBlank(message = "Nombre obligatorio")
    private String nombre;

    private String descripcion;

    // getters y setters

    public @NotBlank(message = "Nombre obligatorio") String getNombre() {
        return nombre;
    }

    public void setNombre(@NotBlank(message = "Nombre obligatorio") String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}
