# SISTEMA DE PRODUCTO Y LOGIN CON JWT - ANGULAR 17

Este proyecto es una aplicación escalable desarrollada con Angular 17.3.0. Implementa un sistema de gestión de productos, con autenticación de usuarios y una interfaz responsiva, optimizada para una experiencia de usuario fluida y eficiente.

## Características

✅ **JWT para autenticacion**  
 Uso de JWT para iniciar sesion y el token es almacenado en sessionStorage para poder acceder a las aplicacion.

✅ **Arquitectura limpia**  
 Garantiza un código escalable y mantenible.

✅ **Componentes reutilizables**  
 Optimizan la consistencia y reducen la duplicación.

✅ **Carga dinámica de formularios**  
 Basada en archivos JSON de configuración.

✅ **Validaciones centralizadas**  
 Para un control uniforme en toda la aplicación.

✅ **Interceptors centralizados**  
 Manejo de errores, autenticación y respuestas genéricas.

✅ **Guards para protección de rutas**  
 Control de acceso según el rol de autenticación del usuario.

✅ **Directivas personalizadas**  
 Para validación de formularios y manejo responsivo.

✅ **Respuestas genéricas**  
 Estandarizan la comunicación y el control desde Angular.

✅ **Lazy loading**  
 Optimiza el rendimiento cargando módulos bajo demanda.

✅ **Skeleton screens**  
 Mejoran la experiencia del usuario mientras se cargan los datos.

✅ **Spinners de carga**  
 Indican estados de espera de manera clara e intuitiva.

✅ **Notificaciones tipo Toast**  
 Mensajes amigables utilizando SnackBar para informar al usuario de forma no intrusiva.

✅ **Angular Material y Responsivo**  
 Uso de componentes modernos basados en Material Design para una interfaz consistente y atractiva.

✅ **Uso de TypeScript**
para tipado seguro y mantenimiento más sencillo.

## Funcionalidades

✅ **Paginas**

        - login
        - listar productos
        - crear productos
        - editar producto (dialog)
        - ver producto (dialog)
        - eliminar producto (dialog de confirmacion)

✅ **Operaciones CRUD completas de producto**  
 Funcionalidad para crear, leer, actualizar y eliminar productos.

✅ **Filtrado avanzado**  
 Posibilidad de filtrar productos por el campo nombre, facilitando la búsqueda y organización.

✅ **Login**  
 El usuario puede loguearse con su usuario y contraseña y gestionar los productos

✅ **Roles**  
 Existen 2 tipo de roles:

        * ADMIN: este rol puede listar, crear, editar, ver y eliminar productos
        * USER: este rol puede listar y ver el detalle de un producto

## Posibles mejoras del sistema

1. Usar cookies HttpOnly y Secure para almacenar tokens, minimizando riesgos de secuestro del token y ataques maliciosos de JavaScript (XSS).
2. Permitir subir imágenes de los productos y mostrar una previsualización antes de guardar, esto mejora la experiencia de usuario y facilita la identificacion de productos.
3. Implementar la funcionalidad de exportar la lista de productos a Excel o CSV.

## Estructura del Proyecto

```
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/         # Guardias de rutas para autenticación
│   │   │   ├── interceptors/   # Interceptores HTTP para tokens de auth
│   │   │   └── services/       # Servicios core (user, product, token)
│   │   │   └── models/         # Modelos (user, product)
│   │   ├── features/
│   │   │   ├── auth/           # Componentes de la funcionalidad de autenticación
│   │   │   │   ├ login/        # Componentes de login, registro
│   │   │   │   └ auth.route.ts # maneja las rutas de auth
│   │   │   └── product/          # Funcionalidad de gestión de tareas
│   │   │       ├─ product-list    # lista de productos paginados
│   │   │       ├─ product-create  # componente para crear productos
│   │   │       ├─ product-edit    # componente para editar o ver el producto
│   │   │       └ product.route.ts # maneja las rutas de productos
│   │   ├── shared/
│   │   │   └── componentes/    # componentes reutilzables como data-table, input-text etc
│   │   │   └── constants/      # constantes de toda la aplicacion
│   │   │   └── directives/     # directivas que se compartes en toda la aplicacion
│   │   │   └── validators/     # validaciones centralizadas para toda la aplicacion
│   │   ├── app.component.ts    # Componente raíz
│   │   ├── app.config.ts       # Configuración de la app
│   │   └── app.routes.ts       # Enrutamiento de la app
│   ├── assets/                 # Activos estáticos (imágenes, iconos)
│   ├── environments/           # Archivos de configuración de entorno
│   ├── styles.scss             # Estilos globales
│   └── index.html              # Archivo HTML principal
├── dist/                       # Salida de compilación
├── angular.json                # Configuración del workspace de Angular
├── package.json                # Dependencias y scripts
└── tsconfig.json               # Configuración de TypeScript
```

## Variables Globales y Configuración

La aplicación utiliza archivos de entorno para la configuración:

```typescript
export const environment = {
  production: false,
  apiUrl: "http://localhost:3000",
};
```

## Entorno de Desarrollo

### Instalar dependencias

Ejecuta `npm install` en la raiz del proyecto

### Servidor de desarrollo

Ejecuta `ng serve` para un servidor de desarrollo. Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias cualquiera de los archivos fuente.

### Generación de código

Ejecuta `ng generate component nombre-componente` para generar un nuevo componente. También puedes usar `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.
