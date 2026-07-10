package com.rapidocourier.servicio_clientes.dto.response;

import java.util.UUID;

public class ClienteResponse {

    private UUID id;
    private String dni;
    private String nombreCompleto;
    private String email;
    private String telefono;

    public ClienteResponse(
            UUID id,
            String dni,
            String nombreCompleto,
            String email,
            String telefono
    ) {
        this.id = id;
        this.dni = dni;
        this.nombreCompleto = nombreCompleto;
        this.email = email;
        this.telefono = telefono;
    }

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