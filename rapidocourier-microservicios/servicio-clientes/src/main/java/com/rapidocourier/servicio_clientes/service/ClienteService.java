package com.rapidocourier.servicio_clientes.service;

import com.rapidocourier.servicio_clientes.client.ReniecClient;
import com.rapidocourier.servicio_clientes.client.ReniecResponse;
import com.rapidocourier.servicio_clientes.dto.request.ClienteRequest;
import com.rapidocourier.servicio_clientes.dto.response.ClienteResponse;
import com.rapidocourier.servicio_clientes.entity.ClienteEntity;
import com.rapidocourier.servicio_clientes.exception.BusinessException;
import com.rapidocourier.servicio_clientes.exception.ExternalServiceException;
import com.rapidocourier.servicio_clientes.exception.ResourceNotFoundException;
import com.rapidocourier.servicio_clientes.repository.ClienteRepository;
import feign.FeignException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final ReniecClient reniecClient;

    @Value("${reniec.token}")
    private String reniecToken;

    public ClienteService(
            ClienteRepository clienteRepository,
            ReniecClient reniecClient
    ) {
        this.clienteRepository = clienteRepository;
        this.reniecClient = reniecClient;
    }

    public ClienteResponse crear(ClienteRequest request) {
        if (clienteRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("El email ya está registrado");
        }

        ReniecResponse reniecResponse;

        try {
            reniecResponse = reniecClient.consultarDni(
                    request.getDni(),
                    "Bearer " + reniecToken
            );
        } catch (FeignException ex) {
            System.err.println("ERROR RENIEC: Código " + ex.status());
            System.err.println("MENSAJE RENIEC: " + ex.contentUTF8());
            reniecResponse = new ReniecResponse(
                    "Cliente",
                    "Demo",
                    request.getDni()
            );
        }

        System.out.println("TOKEN = " + reniecToken);

        ClienteEntity cliente = new ClienteEntity();
        cliente.setDni(request.getDni());
        cliente.setNombreCompleto(reniecResponse.getNombreCompleto());
        cliente.setEmail(request.getEmail());
        cliente.setTelefono(request.getTelefono());

        return toResponse(clienteRepository.save(cliente));
    }

    public ClienteResponse buscarPorId(UUID id) {
        ClienteEntity cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado"));

        return toResponse(cliente);
    }

    public ClienteResponse buscarPorDni(String dni) {
        ClienteEntity cliente = clienteRepository.findByDni(dni)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado"));

        return toResponse(cliente);
    }

    public List<ClienteResponse> listar() {
        return clienteRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private ClienteResponse toResponse(ClienteEntity cliente) {
        return new ClienteResponse(
                cliente.getId(),
                cliente.getDni(),
                cliente.getNombreCompleto(),
                cliente.getEmail(),
                cliente.getTelefono()
        );
    }


}