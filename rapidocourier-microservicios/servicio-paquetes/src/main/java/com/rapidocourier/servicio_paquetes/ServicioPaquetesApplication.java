package com.rapidocourier.servicio_paquetes;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;


@EnableFeignClients
@SpringBootApplication
public class ServicioPaquetesApplication {

	public static void main(String[] args) {
		SpringApplication.run(ServicioPaquetesApplication.class, args);
	}

}
