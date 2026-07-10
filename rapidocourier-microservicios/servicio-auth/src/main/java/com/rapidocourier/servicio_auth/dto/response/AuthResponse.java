package com.rapidocourier.servicio_auth.dto.response;

import java.util.UUID;

public class AuthResponse {

    private UUID userId;
    private String nombre;
    private String email;
    private String role;
    private String token;

    public AuthResponse(UUID userId, String nombre, String email, String role, String token) {
        this.userId = userId;
        this.nombre = nombre;
        this.email = email;
        this.role = role;
        this.token = token;
    }

    public UUID getUserId() {
        return userId;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public String getToken() {
        return token;
    }
}