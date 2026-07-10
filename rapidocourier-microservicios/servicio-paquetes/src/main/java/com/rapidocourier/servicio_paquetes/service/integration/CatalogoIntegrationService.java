package com.rapidocourier.servicio_paquetes.service.integration;

import com.rapidocourier.servicio_paquetes.client.ApiResponseCatalogo;
import com.rapidocourier.servicio_paquetes.client.CatalogoCategoriaResponse;
import com.rapidocourier.servicio_paquetes.client.CatalogoClient;
import com.rapidocourier.servicio_paquetes.exception.ExternalServiceException;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class CatalogoIntegrationService {

    private final CatalogoClient catalogoClient;

    public CatalogoIntegrationService(CatalogoClient catalogoClient) {
        this.catalogoClient = catalogoClient;
    }

    @CircuitBreaker(name = "catalogoService", fallbackMethod = "fallbackBuscarCategoriaPorId")
    @Retry(name = "catalogoService")
    public CatalogoCategoriaResponse buscarCategoriaPorId(UUID categoriaId) {
        ApiResponseCatalogo<CatalogoCategoriaResponse> response = catalogoClient.buscarPorId(categoriaId);

        if (response == null || response.getData() == null) {
            throw new ExternalServiceException("No se pudo obtener la categoría con ID: " + categoriaId);
        }

        return response.getData();
    }

    public CatalogoCategoriaResponse fallbackBuscarCategoriaPorId(UUID categoriaId, Throwable throwable) {
        throw new ExternalServiceException(
                "Servicio catálogo no disponible. No se pudo validar la categoría con ID: " + categoriaId
        );
    }
}