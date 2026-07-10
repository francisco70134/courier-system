package com.rapidocourier.servicio_paquetes.service.integration;

import com.rapidocourier.servicio_paquetes.client.ApiResponseCliente;
import com.rapidocourier.servicio_paquetes.client.ClienteClient;
import com.rapidocourier.servicio_paquetes.client.ClienteResponse;
import com.rapidocourier.servicio_paquetes.exception.ExternalServiceException;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.springframework.stereotype.Service;

@Service
public class ClienteIntegrationService {

    private final ClienteClient clienteClient;

    public ClienteIntegrationService(ClienteClient clienteClient) {
        this.clienteClient = clienteClient;
    }

    @CircuitBreaker(name = "clientesService", fallbackMethod = "fallbackBuscarPorDni")
    @Retry(name = "clientesService")
    public ClienteResponse buscarPorDni(String dni) {
        ApiResponseCliente<ClienteResponse> response = clienteClient.buscarPorDni(dni);

        if (response == null || response.getData() == null) {
            throw new ExternalServiceException("No se pudo obtener información del cliente con DNI: " + dni);
        }

        return response.getData();
    }

    public ClienteResponse fallbackBuscarPorDni(String dni, Throwable throwable) {
        throw new ExternalServiceException(
                "Servicio clientes no disponible. No se pudo validar el cliente con DNI: " + dni
        );
    }
}