package com.rapidocourier.servicio_clientes.controller;

import com.rapidocourier.servicio_clientes.dto.request.ClienteRequest;
import com.rapidocourier.servicio_clientes.dto.response.ApiResponse;
import com.rapidocourier.servicio_clientes.dto.response.ClienteResponse;
import com.rapidocourier.servicio_clientes.service.ClienteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/clientes")
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ClienteResponse>> crear(@Valid @RequestBody ClienteRequest request) {
        ClienteResponse response = clienteService.crear(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Cliente registrado correctamente", response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ClienteResponse>> buscarPorId(@PathVariable java.util.UUID id) {
        return ResponseEntity.ok(
                ApiResponse.success("Cliente encontrado", clienteService.buscarPorId(id))
        );
    }

    @GetMapping("/dni/{dni}")
    public ResponseEntity<ApiResponse<ClienteResponse>> buscarPorDni(@PathVariable String dni) {
        return ResponseEntity.ok(
                ApiResponse.success("Cliente encontrado", clienteService.buscarPorDni(dni))
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<java.util.List<ClienteResponse>>> listar() {
        return ResponseEntity.ok(
                ApiResponse.success("Clientes encontrados", clienteService.listar())
        );
    }

    /*para pruebas*/

    @Value("${mensaje.prueba}")
    private String mensajePrueba;

    @GetMapping("/config-test")
    public String configTest() {
        return mensajePrueba;
    }
}