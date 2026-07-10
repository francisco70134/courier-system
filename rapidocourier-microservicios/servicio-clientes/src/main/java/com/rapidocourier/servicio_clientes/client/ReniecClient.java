package com.rapidocourier.servicio_clientes.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(
        name = "reniec-client",
        url = "https://api.decolecta.com/v1/reniec"
)
public interface ReniecClient {

    @GetMapping("/dni")
    ReniecResponse consultarDni(
            @RequestParam("numero") String dni,
            @RequestHeader("Authorization") String authorization
    );
}