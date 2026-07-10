package com.rapidocourier.servicio_paquetes.dto.request;

import com.rapidocourier.servicio_paquetes.enums.EstadoPaquete;
import jakarta.validation.constraints.NotNull;

public class EstadoUpdateRequest {

    @NotNull(message = "El nuevo estado es obligatorio")
    private EstadoPaquete nuevoEstado;

    private String usuario;

    public EstadoPaquete getNuevoEstado() {
        return nuevoEstado;
    }

    public String getUsuario() {
        return usuario == null || usuario.isBlank() ? "sistema" : usuario;
    }
}