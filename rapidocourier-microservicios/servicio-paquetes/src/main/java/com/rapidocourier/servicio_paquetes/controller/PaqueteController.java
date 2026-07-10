package com.rapidocourier.servicio_paquetes.controller;

import com.rapidocourier.servicio_paquetes.dto.request.PaqueteCreateRequest;
import com.rapidocourier.servicio_paquetes.dto.response.ApiResponse;
import com.rapidocourier.servicio_paquetes.dto.response.PaqueteResponse;
import com.rapidocourier.servicio_paquetes.service.PaqueteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.rapidocourier.servicio_paquetes.dto.request.EstadoUpdateRequest;
import com.rapidocourier.servicio_paquetes.dto.response.HistorialEstadoResponse;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/paquetes")
public class PaqueteController {

    private final PaqueteService paqueteService;

    public PaqueteController(PaqueteService paqueteService) {
        this.paqueteService = paqueteService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<PaqueteResponse>> crear(
            @Valid @RequestBody PaqueteCreateRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Paquete registrado correctamente",
                        paqueteService.crear(request)
                ));
    }


    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PaqueteResponse>> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(
                ApiResponse.success("Paquete encontrado", paqueteService.buscarPorId(id))
        );
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<ApiResponse<PaqueteResponse>> actualizarEstado(
            @PathVariable UUID id,
            @Valid @RequestBody EstadoUpdateRequest request
    ) {
        return ResponseEntity.ok(
                ApiResponse.success("Estado actualizado correctamente", paqueteService.actualizarEstado(id, request))
        );
    }

    @GetMapping("/{id}/historial")
    public ResponseEntity<ApiResponse<List<HistorialEstadoResponse>>> historial(@PathVariable UUID id) {
        return ResponseEntity.ok(
                ApiResponse.success("Historial encontrado", paqueteService.obtenerHistorial(id))
        );
    }

    @GetMapping("/busqueda")
    public ResponseEntity<ApiResponse<List<PaqueteResponse>>> buscar(
            @RequestParam String texto
    ) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Resultados encontrados",
                        paqueteService.buscarPorTexto(texto)
                )
        );
    }

    @GetMapping("/filtro")
    public ResponseEntity<ApiResponse<List<PaqueteResponse>>> filtrar(
            @RequestParam String sucursal,
            @RequestParam(required = false) String estado
    ) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Resultados encontrados",
                        paqueteService.filtrar(
                                sucursal,
                                estado
                        )
                )
        );
    }

    @PostMapping("/{paqueteId}/categorias/{categoriaId}")
    public ResponseEntity<ApiResponse<PaqueteResponse>> asignarCategoria(
            @PathVariable UUID paqueteId,
            @PathVariable UUID categoriaId
    ) {
        return ResponseEntity.ok(
                ApiResponse.success(
                        "Categoría asignada correctamente",
                        paqueteService.asignarCategoria(paqueteId, categoriaId)
                )
        );
    }
}