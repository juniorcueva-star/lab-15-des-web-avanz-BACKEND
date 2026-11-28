# Mini Marketplace - Backend

API REST de productos construida con Node.js, Express, Sequelize y MySQL.

## Requisitos

- Node.js 18.18 o superior
- Una base de datos MySQL (Railway o local)

## Puesta en marcha

1. Instalar las dependencias: `npm install`
2. Copiar `.env.example` como `.env` y completar las credenciales de la base de datos
3. Ejecutar el servidor: `npm run dev`
4. Insertar los datos de prueba: `npm run seed`

## Endpoints

| Método | Ruta                | Descripción            |
|--------|---------------------|------------------------|
| GET    | `/api/products`     | Listar productos       |
| GET    | `/api/products/:id` | Obtener un producto    |
| POST   | `/api/products`     | Crear un producto      |
| PUT    | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto   |

Los cuerpos de ejemplo para POST y PUT están en la carpeta `pruebas/`.
