package com.rapidocourier.servicio_catalogo.service;

import com.rapidocourier.servicio_catalogo.dto.request.CategoriaRequest;
import com.rapidocourier.servicio_catalogo.dto.response.CategoriaResponse;
import com.rapidocourier.servicio_catalogo.repository.CategoriaEntity;
import com.rapidocourier.servicio_catalogo.repository.CategoriaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class CategoriaService {

    private final CategoriaRepository repository;

    public CategoriaService(CategoriaRepository repository) {
        this.repository = repository;
    }

    public CategoriaResponse crear(CategoriaRequest request) {

        if (repository.existsByNombre(request.getNombre())) {
            throw new RuntimeException("La categoría ya existe");
        }

        CategoriaEntity categoria = new CategoriaEntity();
        categoria.setNombre(request.getNombre());
        categoria.setDescripcion(request.getDescripcion());

        categoria = repository.save(categoria);

        return new CategoriaResponse(
                categoria.getId(),
                categoria.getNombre(),
                categoria.getDescripcion()
        );
    }

    public List<CategoriaResponse> listar() {

        return repository.findAll()
                .stream()
                .map(categoria ->
                        new CategoriaResponse(
                                categoria.getId(),
                                categoria.getNombre(),
                                categoria.getDescripcion()
                        ))
                .toList();
    }

    public CategoriaResponse buscarPorId(UUID id) {
        CategoriaEntity categoria = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        return new CategoriaResponse(
                categoria.getId(),
                categoria.getNombre(),
                categoria.getDescripcion()
        );
    }
}
