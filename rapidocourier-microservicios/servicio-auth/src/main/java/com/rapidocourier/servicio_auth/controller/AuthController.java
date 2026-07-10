package com.rapidocourier.servicio_auth.controller;

import com.rapidocourier.servicio_auth.dto.request.LoginRequest;
import com.rapidocourier.servicio_auth.dto.request.RegisterRequest;
import com.rapidocourier.servicio_auth.dto.response.ApiResponse;
import com.rapidocourier.servicio_auth.dto.response.AuthResponse;
import com.rapidocourier.servicio_auth.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }


    /*STAR PRUEBAS*/

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<String>> me() {
        return ResponseEntity.ok(
                ApiResponse.success("Token válido", "Acceso autorizado")
        );
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> admin() {
        return ResponseEntity.ok(
                ApiResponse.success("ADMIN OK", "Solo ADMIN")
        );
    }

    @GetMapping("/operador")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR')")
    public ResponseEntity<ApiResponse<String>> operador() {
        return ResponseEntity.ok(
                ApiResponse.success("OPERADOR OK", "Admin u Operador")
        );
    }

    @GetMapping("/cliente")
    @PreAuthorize("hasAnyRole('ADMIN','OPERADOR','CLIENTE')")
    public ResponseEntity<ApiResponse<String>> cliente() {
        return ResponseEntity.ok(
                ApiResponse.success("CLIENTE OK", "Todos los roles")
        );
    }

    /*END PRUEBAS*/


    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Usuario registrado correctamente", response));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);

        return ResponseEntity
                .ok(ApiResponse.success("Login correcto", response));
    }
}