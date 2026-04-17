# MarketSoft Frontend SPA

## Integrantes
- Juan Jose Loaiza Gutierrez

- Juan Jose Pinzon Hernandez

- Willfran Alexander Castro Muñoz

## Tecnologías usadas
- React
- Axios
- Bootstrap
- react-router-dom

## Descripción general
Este proyecto corresponde al frontend del sistema MarketSoft.  
Se desarrolló como una SPA en React para consumir la API REST del supermercado y permitir la gestión de productos, usuarios, proveedores y ventas.

## Estructura del proyecto
La aplicación se organizó en varias carpetas para separar mejor cada parte del desarrollo:

- `src/components/layout`: contiene la barra de navegación.
- `src/components/resource`: contiene componentes reutilizables como formularios, tablas y páginas CRUD.
- `src/config`: aquí se configura la información de cada módulo, sus campos y endpoints.
- `src/hooks`: maneja la lógica para consultar, crear, editar y eliminar registros.
- `src/services`: contiene la conexión con la API usando Axios.
- `src/utils`: incluye funciones de apoyo para el manejo de datos.
- `src/pages`: contiene la página principal.

## Módulos implementados
- Productos
- Usuarios
- Proveedores
- Ventas

En cada módulo se puede:
- listar registros
- crear registros
- editar registros
- eliminar registros

## Configuración de la API
La aplicación utiliza la siguiente variable de entorno:

```env
REACT_APP_API_BASE_URL=http://localhost:3000