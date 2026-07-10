package com.rapidocourier.servicio_paquetes.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@FeignClient(name = "servicio-catalogo")
public interface CatalogoClient {

    @GetMapping("/api/v1/categorias/{id}")
    ApiResponseCatalogo<CatalogoCategoriaResponse> buscarPorId(@PathVariable("id") UUID id);
}