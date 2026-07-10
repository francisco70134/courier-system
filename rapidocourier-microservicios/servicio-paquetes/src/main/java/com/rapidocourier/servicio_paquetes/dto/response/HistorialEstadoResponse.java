package com.rapidocourier.servicio_paquetes.dto.response;

import com.rapidocourier.servicio_paquetes.enums.EstadoPaquete;

import java.time.LocalDateTime;
import java.util.UUID;

public class HistorialEstadoResponse {

    private UUID id;
    private EstadoPaquete estado;
    private LocalDateTime fechaCambio;
    private String usuario;

    public HistorialEstadoResponse(UUID id, EstadoPaquete estado, LocalDateTime fechaCambio, String usuario) {
        this.id = id;
        this.estado = estado;
        this.fechaCambio = fechaCambio;
        this.usuario = usuario;
    }

    public UUID getId() { return id; }
    public EstadoPaquete getEstado() { return estado; }
    public LocalDateTime getFechaCambio() { return fechaCambio; }
    public String getUsuario() { return usuario; }
}