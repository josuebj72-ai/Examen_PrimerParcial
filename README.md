# incidencias-api

API REST en memoria para registrar, consultar, filtrar y actualizar incidencias
de soporte técnico.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```powershell
npm install
$env:PORT = "3000"
npm start
```

El puerto puede configurarse con la variable de entorno `PORT`; si no se define,
se usa `3000`.

## Pruebas

```powershell
npm test
```

## Endpoints

- `GET /api/health`
- `GET /api/incidencias?estado=abierta&categoria=red`
- `GET /api/incidencias/:id`
- `POST /api/incidencias`
- `PUT /api/incidencias/:id`

Los catálogos aceptados son:

- categorías: `red`, `software`, `hardware`
- prioridades: `baja`, `media`, `alta`
- estados: `abierta`, `resuelta`

Para crear una incidencia, envíe `codigo`, `titulo`, `categoria` y `prioridad`.
Para actualizar, envíe al menos `prioridad` o `estado`.
