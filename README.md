# Serie1Ag

Este proyecto es una aplicación web desarrollada con Angular, que interactúa con una API para su funcionamiento.

## Requisitos Previos

Antes de iniciar el proyecto, asegúrate de tener instalados los siguientes elementos:

- **Node.js y npm** (o yarn)
- **Angular CLI**: `npm install -g @angular/cli`

## Configuración y Ejecución del Proyecto

Sigue estos pasos para levantar el proyecto en tu entorno local:

**Nota:** La URL de la API puede ser configurada en los archivos `environment.ts` (para desarrollo) y `environment.prod.ts` (para producción).

### 1. Levantar la API

Es **imprescindible** que la API a la que se conecta esta aplicación esté corriendo y accesible. Asegúrate de seguir las instrucciones de la API para iniciarla.

### 2. Instalar Dependencias

Navega al directorio raíz del proyecto y ejecuta el siguiente comando para instalar todas las dependencias necesarias:

```bash
npm install
```

### 3. Iniciar la Aplicación Angular

Una vez que las dependencias estén instaladas y la API esté funcionando, puedes iniciar la aplicación Angular con el siguiente comando:

```bash
ng serve
```

Esto compilará la aplicación y la servirá en `http://localhost:4200/` (o un puerto similar). La aplicación se recargará automáticamente si realizas cambios en los archivos fuente.

## Funcionalidades Principales

Este proyecto incluye las siguientes funcionalidades clave:

### Autenticación de Usuarios

- **Registro**: Permite a nuevos usuarios crear una cuenta en el sistema.
- **Inicio de Sesión**: Permite a los usuarios existentes acceder a la aplicación.

### Validación de Autenticación por Token

La comunicación con la API está protegida mediante un sistema de autenticación basado en **tokens**. Después de un inicio de sesión exitoso, la aplicación recibe un token de la API, el cual se utiliza para autorizar las solicitudes subsiguientes a los endpoints protegidos de la API. Esto garantiza la seguridad y la integridad de los datos.
