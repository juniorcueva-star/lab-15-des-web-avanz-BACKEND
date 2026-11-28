# Mini Marketplace - Backend

API REST con Node.js, Express, Sequelize y MySQL. Incluye autenticación con JWT, autorización por roles y catálogo por categorías.

## Requisitos

- Node.js 18.18 o superior
- Una base de datos MySQL (Railway o local)

## Puesta en marcha

1. Instalar las dependencias: `npm install`
2. Copiar `.env.example` como `.env` y completar las variables
3. Ejecutar el servidor: `npm run dev` (crea las tablas que falten)
4. Cargar categorías, productos y usuarios de prueba: `npm run seed`

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Conexión a MySQL |
| `JWT_SECRET` | Clave para firmar los tokens (mínimo 32 caracteres) |
| `JWT_EXPIRES_IN` | Duración de la sesión (por defecto `8h`) |
| `FRONTEND_URL` | Dominios autorizados por CORS, separados por comas |
| `SEED_*` | Credenciales de los usuarios que crea `npm run seed` |

## Modelo de datos

- `roles` 1 — N `users`
- `categories` 1 — N `products` (`categoryId`, `imageUrl`)

## Endpoints

| Método | Ruta | Acceso |
|--------|------|--------|
| GET | `/api/health` | Público (estado de la API) |
| POST | `/api/auth/register` | Público (crea un usuario CUSTOMER) |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/me` | Autenticado |
| GET | `/api/categories` | ADMIN, CUSTOMER |
| GET | `/api/products` (`?categoryId=`) | ADMIN, CUSTOMER |
| GET | `/api/products/:id` | ADMIN, CUSTOMER |
| POST | `/api/products` | ADMIN |
| PUT | `/api/products/:id` | ADMIN |
| DELETE | `/api/products/:id` | ADMIN |

Las rutas protegidas requieren la cabecera `Authorization: Bearer <token>`.

## Despliegue en Render

- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Variables: las de la base de datos, `JWT_SECRET`, `FRONTEND_URL` (dominio de Vercel) y `NODE_ENV=production`
