# Rapidocourier Frontend

Frontend desarrollado con React para el sistema de gestión de envíos Rapidocourier.

La aplicación consume los servicios REST del backend desarrollado con Spring Boot mediante una arquitectura basada en microservicios.

## Tecnologías

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- Tailwind CSS

## Requisitos

Antes de ejecutar el frontend es necesario tener instalado:

- Node.js 22 o superior
- npm
- Java 17
- Maven
- PostgreSQL

## Estructura general del proyecto

El sistema está compuesto por dos partes:

```
courier-system/

├── rapidocourier-frontend/
│
└── rapidocourier-microservicios/
    ├── eureka-server
    ├── config-server
    ├── api-gateway
    ├── servicio-auth
    ├── servicio-clientes
    ├── servicio-catalogo
    └── servicio-paquetes
```

## Configuración del backend

Dentro del proyecto backend existe la carpeta:

```
rapidocourier-config
```

Esta carpeta contiene archivos de configuración y referencias necesarias para el funcionamiento de los microservicios.

Es importante mantener esta carpeta porque contiene información utilizada para configurar la comunicación entre servicios, puertos, conexiones y otros parámetros del sistema.

Antes de iniciar el backend se debe verificar que la ruta de esta carpeta se encuentre correctamente configurada en el servicio `config-server`.

Ejemplo:

```
C:/Users/usuario/courier-system/rapidocourier-config
```

## Orden recomendado para iniciar el backend

Para que los servicios funcionen correctamente se recomienda iniciar los componentes en el siguiente orden:

### 1. Config Server

Ubicación:

```
rapidocourier-microservicios/config-server
```

Ejecutar:

```bash
mvn spring-boot:run
```

Puerto:

```
8888
```

---

### 2. Eureka Server

Ubicación:

```
rapidocourier-microservicios/eureka-server
```

Ejecutar:

```bash
mvn spring-boot:run
```

Puerto:

```
8761
```

---

### 3. Servicios principales

Ejecutar los siguientes microservicios:

```
servicio-auth
servicio-clientes
servicio-catalogo
servicio-paquetes
```

Comando:

```bash
mvn spring-boot:run
```

Cada servicio debe registrarse correctamente en Eureka.

---

### 4. API Gateway

Ubicación:

```
rapidocourier-microservicios/api-gateway
```

Ejecutar:

```bash
mvn spring-boot:run
```

Puerto:

```
8080
```

El frontend consumirá las APIs mediante este gateway check.

---

# Instalación del frontend

Clonar el repositorio:

```bash
git clone https://github.com/usuario/rapidocourier-frontend.git
```

Ingresar a la carpeta:

```bash
cd rapidocourier-frontend
```

Instalar dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:8080
```

Esta URL corresponde al API Gateway del backend.

## Ejecutar frontend

Modo desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

## Funcionalidades

- Inicio de sesión con autenticación mediante token
- Gestión de clientes
- Gestión de paquetes
- Gestión de categorías
- Consumo de servicios REST
- Navegación protegida
- Manejo de estados mediante React
- Diseño responsive

## Arquitectura frontend

```
src/

├── components
├── context
├── hooks
├── layouts
├── pages
├── routes
├── services
├── utils
├── App.jsx
└── main.jsx
```

## Backend relacionado

Backend desarrollado con:

- Java 17
- Spring Boot
- Spring Cloud
- Eureka Server
- Spring Cloud Gateway
- Spring Security
- JWT
- PostgreSQL
- OpenFeign

## Autor

Francisco Olortegui