package com.rapidocourier.servicio_clientes.service;

import com.rapidocourier.servicio_clientes.client.ReniecClient;
import com.rapidocourier.servicio_clientes.client.ReniecResponse;
import com.rapidocourier.servicio_clientes.dto.request.ClienteRequest;
import com.rapidocourier.servicio_clientes.dto.response.ClienteResponse;
import com.rapidocourier.servicio_clientes.entity.ClienteEntity;
import com.rapidocourier.servicio_clientes.exception.BusinessException;
import com.rapidocourier.servicio_clientes.exception.ResourceNotFoundException;
import com.rapidocourier.servicio_clientes.repository.ClienteRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ClienteServiceTest {

    @Mock
    private ClienteRepository clienteRepository;

    @Mock
    private ReniecClient reniecClient;

    @InjectMocks
    private ClienteService clienteService;

    @Test
    void crear_deberiaRegistrarClienteCorrectamente() {
        ReflectionTestUtils.setField(clienteService, "reniecToken", "TOKEN_TEST");

        ClienteRequest request = new ClienteRequest();
        ReflectionTestUtils.setField(request, "dni", "43184660");
        ReflectionTestUtils.setField(request, "email", "test@correo.com");
        ReflectionTestUtils.setField(request, "telefono", "987654321");

        when(clienteRepository.existsByEmail("test@correo.com")).thenReturn(false);
        when(reniecClient.consultarDni(eq("43184660"), anyString()))
                .thenReturn(new ReniecResponse("SONIA", "ABANTO", "CALDERON"));

        when(clienteRepository.save(any(ClienteEntity.class))).thenAnswer(invocation -> {
            ClienteEntity cliente = invocation.getArgument(0);
            cliente.setId(UUID.randomUUID());
            return cliente;
        });

        ClienteResponse response = clienteService.crear(request);

        assertNotNull(response);
        assertEquals("43184660", response.getDni());
        assertEquals("SONIA ABANTO CALDERON", response.getNombreCompleto());
        assertEquals("test@correo.com", response.getEmail());

        verify(clienteRepository).save(any(ClienteEntity.class));
    }

    @Test
    void crear_deberiaLanzarBusinessExceptionCuandoEmailExiste() {
        ClienteRequest request = new ClienteRequest();
        ReflectionTestUtils.setField(request, "dni", "43184660");
        ReflectionTestUtils.setField(request, "email", "duplicado@correo.com");
        ReflectionTestUtils.setField(request, "telefono", "987654321");

        when(clienteRepository.existsByEmail("duplicado@correo.com")).thenReturn(true);

        BusinessException ex = assertThrows(
                BusinessException.class,
                () -> clienteService.crear(request)
        );

        assertEquals("El email ya está registrado", ex.getMessage());
        verify(clienteRepository, never()).save(any());
    }

    @Test
    void buscarPorDni_deberiaLanzarResourceNotFoundExceptionCuandoNoExiste() {
        when(clienteRepository.findByDni("00000000")).thenReturn(Optional.empty());

        ResourceNotFoundException ex = assertThrows(
                ResourceNotFoundException.class,
                () -> clienteService.buscarPorDni("00000000")
        );

        assertEquals("Cliente no encontrado", ex.getMessage());
    }
}