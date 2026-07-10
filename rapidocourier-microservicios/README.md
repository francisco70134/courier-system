# Rapidocourier - Sistema de Gestión de Envíos y Courier 

## Descripción

Rapidocourier es una plataforma robusta desarrollada bajo una **arquitectura de microservicios** para la gestión integral de clientes, paquetes y categorías dentro de una empresa de mensajería y courier.

El sistema permite:
* Registro y gestión de clientes.
* Consulta de identidad validada externamente mediante RENIEC.
* Registro, tasación y seguimiento (tracking) automático de paquetes.
* Gestión de categorías de envío.
* Historial inmutable de estados de envío.
* Búsquedas y filtros avanzados.
* Autenticación y autorización segura mediante JWT.
* Comunicación síncrona entre microservicios mediante OpenFeign.
* Descubrimiento dinámico de servicios mediante Eureka.
* Configuración centralizada y externalizada mediante Spring Cloud Config.
* Tolerancia a fallos y resiliencia mediante Circuit Breaker (Resilience4j).

---

## Arquitectura de Microservicios

El proyecto está segmentado en servicios independientes con responsabilidad única:

| Servicio          | Puerto | Función Principal                      | Base de Datos (PostgreSQL)  |
| ----------------- | ------ | -------------------------------------- | --------------------------- |
| Eureka Server     | 8761   | Registro y descubrimiento (Service Registry) | N/A                         |
| Config Server     | 8888   | Configuración centralizada (Perfil Nativo)   | N/A                         |
| API Gateway       | 8080   | Punto único de acceso y enrutamiento   | N/A                         |
| Servicio Auth     | 8081   | Seguridad, registro y emisión de JWT   | `rapidocourier_auth_db`     |
| Servicio Clientes | 8082   | Gestión de clientes e integración RENIEC| `rapidocourier_clientes_db` |
| Servicio Catálogo | 8083   | Gestión de categorías                  | `rapidocourier_catalogo_db` |
| Servicio Paquetes | 8084   | Gestión de envíos, tracking e historial| `rapidocourier_paquetes_db` |

---

## Tecnologías Utilizadas

* **Lenguaje & Framework:** Java 17, Spring Boot 3.2.x, Spring Cloud 2023.0.x
* **Persistencia:** PostgreSQL, Spring Data JPA (Hibernate)
* **Seguridad:** Spring Security, JWT (JSON Web Tokens), BCrypt
* **Infraestructura Cloud:** Eureka Server, Spring Cloud Config Server, API Gateway
* **Comunicación & Resiliencia:** OpenFeign, Resilience4j (Circuit Breaker)
* **Herramientas de Desarrollo:** Maven, Postman

---

## Requisitos Previos y Bases de Datos

Para ejecutar este proyecto en un entorno local, se requiere:

1. **Java 17** (JDK) y **Maven** configurados en las variables de entorno.
2. **PostgreSQL** en ejecución (puerto `5432`, credenciales `postgres`/`admin`).
3. Crear las 4 bases de datos listadas en la tabla de arquitectura (las tablas se generarán automáticamente vía `ddl-auto: update`).
4. Carpeta de configuración local (`rapidocourier-config`) ubicada en el directorio especificado en el perfil nativo del Config Server.

---

## Instrucciones de Despliegue (Orden de Ejecución)

Es **estrictamente necesario** respetar el siguiente orden de arranque para evitar fallos de conexión y garantizar que los clientes consuman su configuración correctamente:

1. **Eureka Server** (`8761`)
2. **Config Server** (`8888`)
3. **Microservicios de Dominio** (Auth, Clientes, Catálogo, Paquetes)
4. **API Gateway** (`8080`)

---

## Flujo General del Sistema

1. El usuario se autentica a través del Gateway hacia el *Servicio Auth*, obteniendo un token JWT.
2. El *API Gateway* recibe las solicitudes posteriores, validando la ruta.
3. *Eureka* resuelve la ubicación exacta del microservicio solicitado.
4. Al registrar un envío, el *Servicio Paquetes* consulta de forma síncrona al *Servicio Clientes* y *Servicio Catálogo* mediante **Feign**.
5. El *Servicio Clientes* consulta la identidad hacia un API externa (RENIEC).
6. El *Servicio Paquetes* genera el tracking automático, calcula la tarifa y registra el estado inicial en el historial.
7. Si algún servicio externo (ej. RENIEC) o interno cae, **Resilience4j (Circuit Breaker)** intercepta la falla, activa un método *fallback* y retorna un HTTP 502 controlado, evitando errores en cascada.

---

## Funcionalidades Implementadas

### Servicio Auth
* Registro de usuarios y roles.
* Login y emisión de JWT encriptado.

### Servicio Clientes
* Registro de clientes.
* Consulta de DNI integrada con API RENIEC.

### Servicio Catálogo
* Registro y listado de categorías de paquetería.

### Servicio Paquetes (Core Domain)
* Registro de paquetes con asignación Many-To-Many a categorías.
* Generación de código de tracking único.
* Historial de estados (One-To-Many).
* Búsqueda integral (por tracking, remitente o destinatario).
* Filtros dinámicos (por sucursal o estado).

---

## Resiliencia y Configuración

* **Circuit Breaker:** Implementado con Resilience4j en los clientes Feign. Protege al *Servicio Paquetes* si el *Servicio Clientes* o *Catálogo* sufren caídas de red o latencia extrema.
* **Config Server:** Centralización absoluta de las propiedades. Los archivos `servicio-auth.yaml`, `servicio-clientes.yaml`, `servicio-catalogo.yaml`, `servicio-paquetes.yaml` y `api-gateway.yaml` se consumen dinámicamente al arranque.

---

## Pruebas Unitarias y Calidad (Testing)

Se implementaron pruebas unitarias utilizando **JUnit 5** y **Mockito** para garantizar la fiabilidad de la lógica de negocio aislando las dependencias externas (Mocking de repositorios y clientes Feign). La cobertura se aplicó en los microservicios core:

* **Servicio Clientes:** * Simulación de respuestas exitosas del API de RENIEC.
    * Validación de reglas de negocio (ej. prevención de correos duplicados `BusinessException`).
    * Manejo de excepciones ante recursos no encontrados (`ResourceNotFoundException`).

* **Servicio Paquetes:** * Validación de la creación de envíos, incluyendo la generación automática de códigos de tracking y cálculo de tarifas.
    * Simulación de la comunicación síncrona con el Servicio de Clientes para validar remitentes y destinatarios.
    * **Protección de Máquina de Estados:** Verificación estricta de transiciones de estado válidas (ej. bloqueo de transición directa de `REGISTRADO` a `ENTREGADO`).
## Evidencias de Funcionamiento

* Panel de Eureka registrando todos los servicios en estado `UP`.
* Config Server exponiendo variables exitosamente (puerto 8888).
* Ruteo efectivo del API Gateway.
* Integración real con RENIEC lograda.
* Comportamiento de Fallback (Circuit Breaker) validado simulando caídas.
* Colección de Postman con pruebas E2E exitosas.
* 

---

## Autor

* **Desarrollador:** Edu Abanto
* **Objetivo:** Examen Final / Proyecto de Certificación