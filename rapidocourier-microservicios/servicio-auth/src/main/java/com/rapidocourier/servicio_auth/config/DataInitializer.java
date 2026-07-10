package com.rapidocourier.servicio_auth.config;

import com.rapidocourier.servicio_auth.entity.RoleEntity;
import com.rapidocourier.servicio_auth.entity.UserEntity;
import com.rapidocourier.servicio_auth.repository.RoleRepository;
import com.rapidocourier.servicio_auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            RoleRepository roleRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        crearRol("ADMIN");
        crearRol("OPERADOR");
        crearRol("CLIENTE");

        crearUsuario(
                "Administrador",
                "admin@rapidocourier.pe",
                "Admin123!",
                "ADMIN"
        );

        crearUsuario(
                "Operador",
                "operador@rapidocourier.pe",
                "Operador123!",
                "OPERADOR"
        );

        crearUsuario(
                "Cliente",
                "cliente@rapidocourier.pe",
                "Cliente123!",
                "CLIENTE"
        );
    }

    private void crearRol(String nombre) {
        if (roleRepository.findByNombre(nombre).isEmpty()) {
            roleRepository.save(new RoleEntity(nombre));
        }
    }

    private void crearUsuario(
            String nombre,
            String email,
            String password,
            String roleNombre
    ) {

        if (userRepository.existsByEmail(email)) {
            return;
        }

        RoleEntity role = roleRepository.findByNombre(roleNombre).orElseThrow();

        UserEntity user = new UserEntity();
        user.setNombre(nombre);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);

        userRepository.save(user);
    }
}