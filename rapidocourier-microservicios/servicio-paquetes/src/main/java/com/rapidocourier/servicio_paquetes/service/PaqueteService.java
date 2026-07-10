package com.rapidocourier.servicio_paquetes.service;

import com.rapidocourier.servicio_paquetes.service.integration.ClienteIntegrationService;
import com.rapidocourier.servicio_paquetes.service.integration.CatalogoIntegrationService;
import com.rapidocourier.servicio_paquetes.client.ClienteResponse;
import com.rapidocourier.servicio_paquetes.dto.request.PaqueteCreateRequest;
import com.rapidocourier.servicio_paquetes.dto.response.PaqueteResponse;
import com.rapidocourier.servicio_paquetes.entity.PaqueteEntity;
import com.rapidocourier.servicio_paquetes.enums.EstadoPaquete;
import com.rapidocourier.servicio_paquetes.exception.ExternalServiceException;
import com.rapidocourier.servicio_paquetes.repository.PaqueteRepository;
import org.springframework.stereotype.Service;
import com.rapidocourier.servicio_paquetes.dto.request.EstadoUpdateRequest;
import com.rapidocourier.servicio_paquetes.dto.response.HistorialEstadoResponse;
import com.rapidocourier.servicio_paquetes.entity.HistorialEstadoEntity;
import com.rapidocourier.servicio_paquetes.exception.BusinessException;
import com.rapidocourier.servicio_paquetes.exception.ResourceNotFoundException;
import com.rapidocourier.servicio_paquetes.repository.HistorialEstadoRepository;

import com.rapidocourier.servicio_paquetes.client.CatalogoCategoriaResponse;
import com.rapidocourier.servicio_paquetes.entity.CategoriaEntity;
import com.rapidocourier.servicio_paquetes.repository.CategoriaRepository;
import com.rapidocourier.servicio_paquetes.dto.response.CategoriaResponse;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Set;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class PaqueteService {

    private final PaqueteRepository paqueteRepository;
    private final ClienteIntegrationService clienteIntegrationService;
    private final HistorialEstadoRepository historialRepository;
    private final CategoriaRepository categoriaRepository;
    private final CatalogoIntegrationService catalogoIntegrationService;

    public PaqueteService(
            PaqueteRepository paqueteRepository,
            HistorialEstadoRepository historialRepository,
            CategoriaRepository categoriaRepository,
            ClienteIntegrationService clienteIntegrationService,
            CatalogoIntegrationService catalogoIntegrationService

    ) {
        this.paqueteRepository = paqueteRepository;

        this.historialRepository = historialRepository;
        this.categoriaRepository = categoriaRepository;
        this.clienteIntegrationService = clienteIntegrationService;
        this.catalogoIntegrationService = catalogoIntegrationService;

    }

    public PaqueteResponse crear(PaqueteCreateRequest request) {

        ClienteResponse remitente;
        ClienteResponse destinatario;

        remitente = clienteIntegrationService.buscarPorDni(request.getDniRemitente());
        destinatario = clienteIntegrationService.buscarPorDni(request.getDniDestinatario());

        PaqueteEntity paquete = new PaqueteEntity();

        paquete.setCodigoRastreo(generarTracking());

        paquete.setDescripcion(request.getDescripcion());

        paquete.setPesoKg(request.getPesoKg());

        paquete.setValorDeclarado(request.getValorDeclarado());

        paquete.setTarifa(
                calcularTarifa(
                        request.getPesoKg(),
                        request.getValorDeclarado()
                )
        );

        paquete.setSucursalOrigen(request.getSucursalOrigen());

        paquete.setSucursalDestino(request.getSucursalDestino());

        paquete.setDniRemitente(remitente.getDni());

        paquete.setNombreRemitente(remitente.getNombreCompleto());

        paquete.setDniDestinatario(destinatario.getDni());

        paquete.setNombreDestinatario(destinatario.getNombreCompleto());

        paquete.setEstado(EstadoPaquete.REGISTRADO);

        paquete = paqueteRepository.save(paquete);

        registrarHistorial(paquete, EstadoPaquete.REGISTRADO, "sistema");

        return mapToResponse(paquete);
    }

    private String generarTracking() {
        return "RC-" + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }

    private BigDecimal calcularTarifa(
            BigDecimal peso,
            BigDecimal valorDeclarado
    ) {

        return peso.multiply(BigDecimal.valueOf(10))
                .add(
                        valorDeclarado.multiply(
                                BigDecimal.valueOf(0.02)
                        )
                );
    }

    private PaqueteResponse mapToResponse(
            PaqueteEntity paquete
    ) {

        return new PaqueteResponse(
                paquete.getId(),
                paquete.getCodigoRastreo(),
                paquete.getDescripcion(),
                paquete.getPesoKg(),
                paquete.getValorDeclarado(),
                paquete.getTarifa(),
                paquete.getSucursalOrigen(),
                paquete.getSucursalDestino(),
                paquete.getDniRemitente(),
                paquete.getNombreRemitente(),
                paquete.getDniDestinatario(),
                paquete.getNombreDestinatario(),
                paquete.getEstado(),
                paquete.getCategorias()
                        .stream()
                        .map(c -> new CategoriaResponse(c.getId(), c.getNombre()))
                        .toList()
        );
    }


    public PaqueteResponse buscarPorId(UUID id) {
        PaqueteEntity paquete = paqueteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Paquete no encontrado"));

        return mapToResponse(paquete);
    }

    public PaqueteResponse actualizarEstado(UUID id, EstadoUpdateRequest request) {
        PaqueteEntity paquete = paqueteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Paquete no encontrado"));

        EstadoPaquete estadoActual = paquete.getEstado();
        EstadoPaquete nuevoEstado = request.getNuevoEstado();

        validarTransicion(estadoActual, nuevoEstado);

        paquete.setEstado(nuevoEstado);
        PaqueteEntity actualizado = paqueteRepository.save(paquete);

        registrarHistorial(actualizado, nuevoEstado, request.getUsuario());

        return mapToResponse(actualizado);
    }

    public List<HistorialEstadoResponse> obtenerHistorial(UUID paqueteId) {
        if (!paqueteRepository.existsById(paqueteId)) {
            throw new ResourceNotFoundException("Paquete no encontrado");
        }

        return historialRepository.findByPaqueteIdOrderByFechaCambioAsc(paqueteId)
                .stream()
                .map(h -> new HistorialEstadoResponse(
                        h.getId(),
                        h.getEstado(),
                        h.getFechaCambio(),
                        h.getUsuario()
                ))
                .toList();
    }

    private void registrarHistorial(PaqueteEntity paquete, EstadoPaquete estado, String usuario) {
        HistorialEstadoEntity historial = new HistorialEstadoEntity();
        historial.setPaquete(paquete);
        historial.setEstado(estado);
        historial.setFechaCambio(LocalDateTime.now());
        historial.setUsuario(usuario == null || usuario.isBlank() ? "sistema" : usuario);

        historialRepository.save(historial);
    }

    private void validarTransicion(EstadoPaquete actual, EstadoPaquete nuevo) {
        Map<EstadoPaquete, Set<EstadoPaquete>> transiciones = Map.of(
                EstadoPaquete.REGISTRADO, Set.of(EstadoPaquete.EN_TRANSITO),
                EstadoPaquete.EN_TRANSITO, Set.of(EstadoPaquete.EN_SUCURSAL_DESTINO),
                EstadoPaquete.EN_SUCURSAL_DESTINO, Set.of(EstadoPaquete.ENTREGADO),
                EstadoPaquete.ENTREGADO, Set.of()
        );

        if (!transiciones.get(actual).contains(nuevo)) {
            throw new BusinessException(
                    "Transición inválida: " + actual + " -> " + nuevo
            );
        }
    }

    public List<PaqueteResponse> buscarPorTexto(String texto) {

        return paqueteRepository.buscarPorTexto(texto)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<PaqueteResponse> filtrar(
            String sucursal,
            String estado
    ) {

        return paqueteRepository
                .buscarPorSucursalYEstado(
                        sucursal,
                        estado
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public PaqueteResponse asignarCategoria(UUID paqueteId, UUID categoriaId) {
        PaqueteEntity paquete = paqueteRepository.findById(paqueteId)
                .orElseThrow(() -> new ResourceNotFoundException("Paquete no encontrado"));

        CatalogoCategoriaResponse categoriaCatalogo;

        categoriaCatalogo = catalogoIntegrationService.buscarCategoriaPorId(categoriaId);

        CategoriaEntity categoria = categoriaRepository.findById(categoriaId)
                .orElseGet(() -> categoriaRepository.save(
                        new CategoriaEntity(
                                categoriaCatalogo.getId(),
                                categoriaCatalogo.getNombre()
                        )
                ));

        paquete.getCategorias().add(categoria);

        return mapToResponse(paqueteRepository.save(paquete));
    }
}