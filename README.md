# Proyecto 2 - Modulo 2 (NodeJS, Express y MongoDB)

Autor: Albeiro B.

Este proyecto corresponde al modulo 2 del curso "Desarrollo del lado servidor: NodeJS, Express y MongoDB".

## Objetivo

- Configurar una base MongoDB local.
- Hacer CRUD completo de bicicletas sobre MongoDB.
- Conectar el modelo con Mongo usando Mongoose.
- Probar API y modelo con tests automatizados.

## Requisitos del modulo 2 y ubicacion para revision

1. Carpeta `models` dentro de `spec`.
   - Ubicacion: `spec/models/`

2. Tests aprobados.
   - Revisar ejecucion: comando `npm test`
   - Ubicacion de configuracion: `package.json` (script `test`)

3. Tests de cada operacion de la API de bicicleta.
   - Ubicacion: `spec/bicicleta_api_test.spec.js`
   - Cubre: `GET`, `GET /:codigo`, `POST`, `PUT`, `DELETE`

4. Archivo `bicicleta_api_test.spec.js`.
   - Ubicacion: `spec/bicicleta_api_test.spec.js`

5. Todos los tests aprobados al ejecutar `npm test`.
   - Revisar ejecucion: comando `npm test`
   - Suites: API + modelo con persistencia

6. Colecciones actuales desde Mongo Compass conectado a Mongo local.
   - Conexion usada: `mongodb://127.0.0.1:27017`
   - Base a revisar: `red_bicicletas`
   - Coleccion esperada: `bicicletas`
   - Codigo relacionado: `src/db/mongoose.js` y `src/models/bicicleta.js`

7. Base local `red_bicicletas` conectada usando Mongoose.
   - Ubicacion de conexion por defecto: `src/db/mongoose.js`
   - Integracion en arranque: `server.js`

8. Modelo funcional usando Postman.
   - Endpoints: `src/routes/api.js`
   - Modelo Mongoose: `src/models/bicicleta.js`
   - Probar en Postman con rutas `/api/bicicletas`

9. Documentos generados en base local visibles en Mongo Compass.
   - Generados via API: `src/routes/api.js` (POST/PUT/DELETE)
   - Persistidos por modelo: `src/models/bicicleta.js`

10. Tests del modelo Bicicleta que usan persistencia.
    - Ubicacion: `spec/models/bicicleta_model_test.spec.js`
    - Cubre: crear, leer, actualizar, eliminar y consulta de coleccion

## Conexion Mongo local

El proyecto usa por defecto la base local:

`mongodb://127.0.0.1:27017/red_bicicletas`

Archivo: `src/db/mongoose.js`

Si quieres usar otra base/host, define la variable de entorno `MONGO_URI`.

## Estructura requerida

- `spec/models/` (tests de modelo)
- `spec/bicicleta_api_test.spec.js` (tests de API)
- `src/models/bicicleta.js` (modelo Mongoose)
- `src/routes/api.js` (CRUD API sobre Mongo)

## Instalar y ejecutar

1. Instalar dependencias:
   `npm install`
2. Ejecutar servidor:
   `npm start`
3. Ejecutar tests:
   `npm test`

## Endpoints API (Postman)

- `GET /api/bicicletas`
- `GET /api/bicicletas/:codigo`
- `POST /api/bicicletas`
- `PUT /api/bicicletas/:codigo`
- `DELETE /api/bicicletas/:codigo`
- `GET /api/bicicletas-db`

Body ejemplo para `POST` / `PUT`:

```json
{
  "codigo": 3,
  "color": "Verde",
  "modelo": "Plegable",
  "lat": 4.6104,
  "lng": -74.083
}
```

## Validacion en Mongo Compass

1. Abre Mongo Compass.
2. Conecta a `mongodb://127.0.0.1:27017`.
3. Busca la base `red_bicicletas`.
4. Revisa coleccion `bicicletas`.
5. Ejecuta operaciones desde Postman y verifica que los documentos cambian.

## Tests incluidos

- API CRUD de bicicletas (GET, GET por codigo, POST, PUT, DELETE).
- Persistencia del modelo Bicicleta en Mongo (crear, leer, actualizar, eliminar).

Todos los tests deben quedar aprobados con:

`npm test`
