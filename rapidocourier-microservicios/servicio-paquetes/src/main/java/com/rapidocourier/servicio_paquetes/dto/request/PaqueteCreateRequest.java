package com.rapidocourier.servicio_paquetes.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public class PaqueteCreateRequest {

    @NotBlank(message = "La descripción es obligatoria")
    private String descripcion;

    @NotNull(message = "El peso es obligatorio")
    @Positive(message = "El peso debe ser mayor a cero")
    private BigDecimal pesoKg;

    @NotNull(message = "El valor declarado es obligatorio")
    @Positive(message = "El valor declarado debe ser mayor a cero")
    private BigDecimal valorDeclarado;

    @NotBlank(message = "La sucursal de origen es obligatoria")
    private String sucursalOrigen;

    @NotBlank(message = "La sucursal de destino es obligatoria")
    private String sucursalDestino;

    @Pattern(regexp = "\\d{8}", message = "El DNI del remitente debe tener 8 dígitos")
    private String dniRemitente;

    @Pattern(regexp = "\\d{8}", message = "El DNI del destinatario debe tener 8 dígitos")
    private String dniDestinatario;

    public String getDescripcion() { return descripcion; }
    public BigDecimal getPesoKg() { return pesoKg; }
    public BigDecimal getValorDeclarado() { return valorDeclarado; }
    public String getSucursalOrigen() { return sucursalOrigen; }
    public String getSucursalDestino() { return sucursalDestino; }
    public String getDniRemitente() { return dniRemitente; }
    public String getDniDestinatario() { return dniDestinatario; }
}