package com.rapidocourier.servicio_paquetes.client;

import java.util.UUID;

public class ClienteResponse {

    private UUID id;
    private String dni;
    private String nombreCompleto;
    private String email;
    private String telefono;

    public UUID getId() {
        return id;
    }

    public String getDni() {
        return dni;
    }

    public String getNombreCompleto() {
        return nombreCompleto;
    }

    public String getEmail() {
        return email;
    }

    public String getTelefono() {
        return telefono;
    }
}