package com.rapidocourier.servicio_auth.service;

import com.rapidocourier.servicio_auth.dto.request.LoginRequest;
import com.rapidocourier.servicio_auth.dto.request.RegisterRequest;
import com.rapidocourier.servicio_auth.dto.response.AuthResponse;
import com.rapidocourier.servicio_auth.entity.RoleEntity;
import com.rapidocourier.servicio_auth.entity.UserEntity;
import com.rapidocourier.servicio_auth.exception.BusinessException;
import com.rapidocourier.servicio_auth.exception.ResourceNotFoundException;
import com.rapidocourier.servicio_auth.repository.RoleRepository;
import com.rapidocourier.servicio_auth.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder, JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("El email ya está registrado");
        }

        RoleEntity role = roleRepository.findByNombre(request.getRole())
                .orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado: " + request.getRole()));

        UserEntity user = new UserEntity();
        user.setNombre(request.getNombre());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        UserEntity savedUser = userRepository.save(user);

        String token = jwtService.generateToken(savedUser);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getNombre(),
                savedUser.getEmail(),
                savedUser.getRole().getNombre(),
                token
        );
    }

    public AuthResponse login(LoginRequest request) {
        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Credenciales inválidas"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BusinessException("Credenciales inválidas");
        }

        String token = jwtService.generateToken(user);

        return new AuthResponse(
                user.getId(),
                user.getNombre(),
                user.getEmail(),
                user.getRole().getNombre(),
                token
        );
    }
}