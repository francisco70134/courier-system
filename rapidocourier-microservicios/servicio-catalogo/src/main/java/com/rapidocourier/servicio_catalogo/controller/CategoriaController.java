package com.rapidocourier.servicio_catalogo.controller;

import com.rapidocourier.servicio_catalogo.dto.request.CategoriaRequest;
import com.rapidocourier.servicio_catalogo.dto.response.ApiResponse;
import com.rapidocourier.servicio_catalogo.dto.response.CategoriaResponse;
import com.rapidocourier.servicio_catalogo.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/categorias")
public class CategoriaController {

    private final CategoriaService service;

    public CategoriaController(CategoriaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CategoriaResponse>> crear(
            @Valid @RequestBody CategoriaRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Categoría creada", service.crear(request)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoriaResponse>>> listar() {
        return ResponseEntity.ok(
                ApiResponse.success("Listado de categorías", service.listar())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoriaResponse>> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(
                ApiResponse.success("Categoría encontrada", service.buscarPorId(id))
        );
    }
}