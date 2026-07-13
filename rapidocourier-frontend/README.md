# CourierPro - Frontend Logístico

CourierPro es una plataforma web integral diseñada para la gestión logística, control de envíos y directorio de clientes de una empresa de mensajería. Este proyecto representa la interfaz de usuario (Frontend), construida con un enfoque en la escalabilidad, la experiencia de usuario (UX) y el consumo eficiente de microservicios.

---

## Características Principales

* **Autenticación y Seguridad:** Sistema de Login y Registro protegido por tokens JWT. Interceptores globales para proteger las peticiones a la API.
* **Gestión de Paquetes:** Búsqueda avanzada, filtrado por sucursales y estados, y creación de nuevos envíos con validación en tiempo real.
* **Rastreo Detallado (Rutas Dinámicas):** Vista detallada de cada envío que incluye una línea de tiempo (Timeline) interactiva con el historial de estados del paquete.
* **Directorio de Clientes:** Módulo de administración para registrar y consultar remitentes y destinatarios, preparado para actuar como sistema *fallback* (resiliencia) ante caídas de APIs gubernamentales (ej. Reniec).
* **Diseño Responsivo:** Interfaz moderna y adaptable a dispositivos móviles, tablets y escritorio, estilizada completamente con Tailwind CSS.

---

## Tecnologías y Herramientas

Este proyecto fue desarrollado utilizando las mejores prácticas del ecosistema moderno de JavaScript:

* **Framework Core:** [React](https://reactjs.org/) (Vite)
* **Estilos y UI:** [Tailwind CSS](https://tailwindcss.com/)
* **Enrutamiento:** React Router DOM (Manejo de rutas anidadas y dinámicas)
* **Estado Global:** Zustand (Para el manejo de la sesión de usuario)
* **Peticiones HTTP:** Axios (Configurado con interceptores para JWT)
* **Notificaciones:** React Hot Toast
* **Iconografía:** React Icons (FontAwesome)

---

## Estructura del Proyecto

El código está organizado siguiendo un patrón modular para facilitar su escalabilidad:

```text
src/
├── components/       # Componentes reutilizables (Modales, Layouts, ProtectedRoutes)
├── hooks/            # Custom hooks (ej. useFetch para peticiones asíncronas)
├── pages/            # Vistas principales de la aplicación
│   ├── dashboard/    # Pantallas protegidas (Paquetes, Clientes, Categorías, Detalles)
│   ├── Login.jsx     # Vista de inicio de sesión
│   └── Register.jsx  # Vista de registro de usuarios
├── services/         # Configuración de Axios e integraciones con APIs
├── store/            # Estado global de la aplicación (Zustand)
├── App.jsx           # Enrutador principal de la aplicación
└── main.jsx          # Punto de entrada de React