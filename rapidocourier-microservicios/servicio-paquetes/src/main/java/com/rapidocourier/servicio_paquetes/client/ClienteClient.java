package com.rapidocourier.servicio_paquetes.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "servicio-clientes")
public interface ClienteClient {

    @GetMapping("/api/v1/clientes/dni/{dni}")
    ApiResponseCliente<ClienteResponse> buscarPorDni(@PathVariable("dni") String dni);
}