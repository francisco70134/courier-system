package com.rapidocourier.servicio_paquetes.dto.response;

import com.rapidocourier.servicio_paquetes.enums.EstadoPaquete;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public class PaqueteResponse {

    private UUID id;
    private String codigoRastreo;
    private String descripcion;
    private BigDecimal pesoKg;
    private BigDecimal valorDeclarado;
    private BigDecimal tarifa;
    private String sucursalOrigen;
    private String sucursalDestino;
    private String dniRemitente;
    private String nombreRemitente;
    private String dniDestinatario;
    private String nombreDestinatario;
    private EstadoPaquete estado;
    private List<CategoriaResponse> categorias;

    public PaqueteResponse(
            UUID id,
            String codigoRastreo,
            String descripcion,
            BigDecimal pesoKg,
            BigDecimal valorDeclarado,
            BigDecimal tarifa,
            String sucursalOrigen,
            String sucursalDestino,
            String dniRemitente,
            String nombreRemitente,
            String dniDestinatario,
            String nombreDestinatario,
            EstadoPaquete estado,
            List<CategoriaResponse> categorias
    ) {
        this.id = id;
        this.codigoRastreo = codigoRastreo;
        this.descripcion = descripcion;
        this.pesoKg = pesoKg;
        this.valorDeclarado = valorDeclarado;
        this.tarifa = tarifa;
        this.sucursalOrigen = sucursalOrigen;
        this.sucursalDestino = sucursalDestino;
        this.dniRemitente = dniRemitente;
        this.nombreRemitente = nombreRemitente;
        this.dniDestinatario = dniDestinatario;
        this.nombreDestinatario = nombreDestinatario;
        this.estado = estado;
        this.categorias = categorias;
    }

    public UUID getId() {
        return id;
    }

    public String getCodigoRastreo() {
        return codigoRastreo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public BigDecimal getPesoKg() {
        return pesoKg;
    }

    public BigDecimal getValorDeclarado() {
        return valorDeclarado;
    }

    public BigDecimal getTarifa() {
        return tarifa;
    }

    public String getSucursalOrigen() {
        return sucursalOrigen;
    }

    public String getSucursalDestino() {
        return sucursalDestino;
    }

    public String getDniRemitente() {
        return dniRemitente;
    }

    public String getNombreRemitente() {
        return nombreRemitente;
    }

    public String getDniDestinatario() {
        return dniDestinatario;
    }

    public String getNombreDestinatario() {
        return nombreDestinatario;
    }

    public EstadoPaquete getEstado() {
        return estado;
    }

    public List<CategoriaResponse> getCategorias() {
        return categorias;
    }
}