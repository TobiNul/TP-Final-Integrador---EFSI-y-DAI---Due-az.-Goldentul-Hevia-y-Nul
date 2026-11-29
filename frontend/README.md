# Gamer Republic — Frontend

Interfaz web de Gamer Republic, hecha con React 19, Vite, React Router 7 y Axios.

## Comandos

Se corren desde la carpeta `frontend/`:

| Comando            | Qué hace                                                        |
| ------------------ | --------------------------------------------------------------- |
| `npm install`      | Instala las dependencias.                                       |
| `npm run dev`      | Levanta el servidor de desarrollo en `http://localhost:5173`.   |
| `npm run build`    | Genera la versión de producción en `dist/`.                     |
| `npm run preview`  | Sirve el contenido de `dist/` para probarlo.                    |
| `npm run lint`     | Revisa el código con ESLint.                                    |
| `npm run format`   | Formatea `src/` con Prettier.                                   |
| `npm run test:e2e` | Corre las pruebas end-to-end con Playwright (levanta el backend de prueba). |

Desde la raíz del repo, `npm run dev` levanta backend y frontend juntos.

## Backend

En desarrollo, Vite redirige las llamadas a `/api` a `http://localhost:3000`. Para usar otro backend,
definí `API_PROXY_TARGET` al correr `npm run dev`, o `VITE_API_URL` en un `.env` (ver `.env.example`).

## Estructura de `src/`

- `pages/`: una página por ruta.
- `components/`: componentes reutilizables (se importan desde `components/index.js`) y subcarpetas con los de cada página.
- `hooks/`: `useLoad` (cargar datos) y `useAction` (acciones con busy/error/éxito).
- `services/`: cliente HTTP (`http.js`) y servicios de auth, catálogo y datos personales.
- `context/`: sesión del usuario.
- `styles/`: hojas de estilo, importadas desde `App.css`.
