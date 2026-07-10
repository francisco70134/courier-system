package com.rapidocourier.servicio_paquetes.service;

import com.rapidocourier.servicio_paquetes.client.ClienteResponse;
import com.rapidocourier.servicio_paquetes.dto.request.EstadoUpdateRequest;
import com.rapidocourier.servicio_paquetes.dto.request.PaqueteCreateRequest;
import com.rapidocourier.servicio_paquetes.dto.response.PaqueteResponse;
import com.rapidocourier.servicio_paquetes.entity.PaqueteEntity;
import com.rapidocourier.servicio_paquetes.enums.EstadoPaquete;
import com.rapidocourier.servicio_paquetes.exception.BusinessException;
import com.rapidocourier.servicio_paquetes.exception.ResourceNotFoundException;
import com.rapidocourier.servicio_paquetes.repository.CategoriaRepository;
import com.rapidocourier.servicio_paquetes.repository.HistorialEstadoRepository;
import com.rapidocourier.servicio_paquetes.repository.PaqueteRepository;
import com.rapidocourier.servicio_paquetes.service.integration.CatalogoIntegrationService;
import com.rapidocourier.servicio_paquetes.service.integration.ClienteIntegrationService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaqueteServiceTest {

    @Mock
    private PaqueteRepository paqueteRepository;

    @Mock
    private ClienteIntegrationService clienteIntegrationService;

    @Mock
    private HistorialEstadoRepository historialRepository;

    @Mock
    private CategoriaRepository categoriaRepository;

    @Mock
    private CatalogoIntegrationService catalogoIntegrationService;

    @InjectMocks
    private PaqueteService paqueteService;

    @Test
    void crear_deberiaRegistrarPaqueteCorrectamente() {
        PaqueteCreateRequest request = new PaqueteCreateRequest();
        ReflectionTestUtils.setField(request, "descripcion", "Documentos legales");
        ReflectionTestUtils.setField(request, "pesoKg", BigDecimal.valueOf(1.5));
        ReflectionTestUtils.setField(request, "valorDeclarado", BigDecimal.valueOf(200));
        ReflectionTestUtils.setField(request, "sucursalOrigen", "Lima");
        ReflectionTestUtils.setField(request, "sucursalDestino", "Arequipa");
        ReflectionTestUtils.setField(request, "dniRemitente", "12345678");
        ReflectionTestUtils.setField(request, "dniDestinatario", "87654321");

        ClienteResponse remitente = new ClienteResponse();
        ReflectionTestUtils.setField(remitente, "id", UUID.randomUUID());
        ReflectionTestUtils.setField(remitente, "dni", "12345678");
        ReflectionTestUtils.setField(remitente, "nombreCompleto", "Cliente Remitente");
        ReflectionTestUtils.setField(remitente, "email", "remitente@correo.com");
        ReflectionTestUtils.setField(remitente, "telefono", "987654321");

        ClienteResponse destinatario = new ClienteResponse();
        ReflectionTestUtils.setField(destinatario, "id", UUID.randomUUID());
        ReflectionTestUtils.setField(destinatario, "dni", "87654321");
        ReflectionTestUtils.setField(destinatario, "nombreCompleto", "Cliente Destinatario");
        ReflectionTestUtils.setField(destinatario, "email", "destinatario@correo.com");
        ReflectionTestUtils.setField(destinatario, "telefono", "987654322");

        when(clienteIntegrationService.buscarPorDni("12345678")).thenReturn(remitente);
        when(clienteIntegrationService.buscarPorDni("87654321")).thenReturn(destinatario);

        when(paqueteRepository.save(any(PaqueteEntity.class))).thenAnswer(invocation -> {
            PaqueteEntity paquete = invocation.getArgument(0);
            ReflectionTestUtils.setField(paquete, "id", UUID.randomUUID());
            return paquete;
        });

        PaqueteResponse response = paqueteService.crear(request);

        assertNotNull(response);
        assertEquals("Documentos legales", response.getDescripcion());
        assertEquals("12345678", response.getDniRemitente());
        assertEquals("87654321", response.getDniDestinatario());
        assertEquals(EstadoPaquete.REGISTRADO, response.getEstado());
        assertNotNull(response.getCodigoRastreo());
        assertNotNull(response.getTarifa());

        verify(paqueteRepository).save(any(PaqueteEntity.class));
        verify(historialRepository).save(any());
    }

    @Test
    void actualizarEstado_deberiaLanzarBusinessExceptionCuandoTransicionEsInvalida() {
        UUID paqueteId = UUID.randomUUID();

        PaqueteEntity paquete = new PaqueteEntity();
        ReflectionTestUtils.setField(paquete, "id", paqueteId);
        paquete.setEstado(EstadoPaquete.REGISTRADO);

        EstadoUpdateRequest request = new EstadoUpdateRequest();
        ReflectionTestUtils.setField(request, "nuevoEstado", EstadoPaquete.ENTREGADO);
        ReflectionTestUtils.setField(request, "usuario", "operador");

        when(paqueteRepository.findById(paqueteId)).thenReturn(Optional.of(paquete));

        BusinessException ex = assertThrows(
                BusinessException.class,
                () -> paqueteService.actualizarEstado(paqueteId, request)
        );

        assertEquals("Transición inválida: REGISTRADO -> ENTREGADO", ex.getMessage());
        verify(paqueteRepository, never()).save(any());
    }

    @Test
    void buscarPorId_deberiaLanzarResourceNotFoundExceptionCuandoNoExiste() {
        UUID paqueteId = UUID.randomUUID();

        when(paqueteRepository.findById(paqueteId)).thenReturn(Optional.empty());

        ResourceNotFoundException ex = assertThrows(
                ResourceNotFoundException.class,
                () -> paqueteService.buscarPorId(paqueteId)
        );

        assertEquals("Paquete no encontrado", ex.getMessage());
    }
}