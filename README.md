# 🍽️ FoodAdmin

Aplicación web administrativa para una plataforma de domicilios de comida. Permite gestionar **productos, categorías, países y usuarios** consumiendo una API REST real, con peticiones asíncronas (Fetch y Axios) y sin recargar la página.

**Tecnologías:** HTML5, CSS3, JavaScript puro, Fetch API, Axios (CDN) y Bootstrap 5 (CDN). Sin frameworks como React, Angular o Vue.

**PEC:** _Isabella Arcila López, David Betancur Arango, Santiago Hoyos Colorado_ · **Ficha:** _3573463_ · **Instructor:** _Yeison Barrio Funieles_

## Requisitos
- Node.js (LTS) y Git
- MongoDB (local o Atlas), usado por la API
- Visual Studio Code con la extensión Live Server (o cualquier servidor estático)

## Configuración y ejecución

### 1. Levantar la API (repositorio aparte, no se modifica)
```bash
git clone https://github.com/yeison-bf/api_react_native
cd api_react_native
copy .env.example .env     # en Linux/Mac: cp .env.example .env
```
Llenar el `.env` (puerto, URI de MongoDB, clave JWT, `ADMIN_PASSWORD`). Luego:
```bash
npm install
npm run seed     
npm run dev      
```
Documentación Swagger: http://localhost:3001/api/docs

### 2. Abrir el frontend
1. Clonar este repositorio y abrir la carpeta en VS Code.
2. Abrir `index.html` con **Go Live** (Live Server).
3. **URL base de la API:** `http://localhost:3001/api`. Si la API corre en otra dirección, cambiar `API_URL` en `assets/js/config/api.js`.

### 3. Iniciar sesión
- Usuario: `admin@fooddelivery.com`
- Contraseña: la definida en `ADMIN_PASSWORD` del `.env` de la API.

Solo el rol `administrador` puede entrar al panel. El servidor es quien valida realmente los permisos.

## Módulos
| Módulo | Funcionalidad |
|---|---|
| Autenticación | Login con JWT, consulta de perfil y cierre de sesión |
| Dashboard | Indicadores (totales) y accesos rápidos para crear registros |
| Productos | CRUD, búsqueda, filtros por país y categoría, disponibilidad e imagen |
| Categorías | CRUD (informa si el servidor impide eliminar una con productos) |
| Países | CRUD (informa si el servidor impide eliminar uno con productos) |
| Usuarios | CRUD con asignación de rol; la contraseña nunca se muestra |
| Roles | Consulta de roles (`GET /api/users/roles`) usada en el formulario de usuarios |

## Dónde se usa Fetch y Axios
| Recurso | Cliente | Archivo |
|---|---|---|
| Productos (GET, POST, PUT, DELETE) | **Fetch** | `services/productService.js` |
| Países (GET, POST, PUT, DELETE) | **Fetch** | `services/countryService.js` |
| Categorías (GET, POST, PUT, DELETE) | **Axios** | `services/categoryService.js` |
| Usuarios (GET, POST, PUT, DELETE) | **Axios** | `services/userService.js` |
| Roles (GET) | **Axios** | `services/roleService.js` |
| Autenticación: login (POST) | **Axios** | `services/authService.js` |
| Autenticación: perfil (GET) | **Fetch** | `services/authService.js` |

Los clientes `fetchApi` y `axiosApi` están en `assets/js/config/api.js`.

## Asincronismo y manejo de errores
- **async/await + try/catch/finally:** login, perfil, listados, formularios y servicios.
- **Promise.all():** dashboard y carga de listas para los selects (países, categorías y roles).
- **Promesas con `.then()/.catch()/.finally()`:** dashboard (`app.js`) y eliminación de registros (`modules/crud.js`).
- **Token JWT:** se guarda en `sessionStorage` y se envía en `Authorization: Bearer <token>`. La contraseña nunca se almacena.
- **Errores HTTP:** 401 (sin sesión o token inválido), 403 (sin permisos), 409 (conflicto, por ejemplo eliminar algo con registros relacionados) y errores de conexión. Se muestran en notificaciones.
- **Interfaz:** indicador de carga, mensaje cuando no hay registros, validación de formularios, confirmación antes de eliminar y actualización de tablas sin recargar la página.

## Estructura del proyecto
```
foodadmin/
├── index.html
├── assets/
│   ├── css/            styles.css, responsive.css
│   ├── images/         logo.svg
│   └── js/
│       ├── config/     api.js (fetchApi, axiosApi, crudService)
│       ├── services/   auth, product, category, country, user, role
│       ├── modules/    auth, products, categories, countries, users, roles + crud.js (compartido)
│       ├── components/ sidebar, navbar, notifications
│       └── app.js
├── git-flow.sh
└── README.md
```

## Flujo de trabajo con Git (Git Flow)
- `main`: versión estable. `develop`: integración.
- `feature/auth`, `feature/products`, `feature/categories`, `feature/countries`, `feature/users-roles`: una por funcionalidad, con Pull Request hacia `develop` y revisión de código.
- `release/1.0.0`: validación final, luego se integra en `main` con la etiqueta `v1.0.0`.
- Commits descriptivos: `feat:`, `fix:`, `style:`, `refactor:`.

## Notas
- La API se consume como servicio externo y no se modifica ni se copia en este repositorio.
- No subir el archivo `.env` de la API ni credenciales al repositorio.
