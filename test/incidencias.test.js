const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");

test("GET /api/health responde con estado OK", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.servicio, "incidencias-api");
  assert.equal(response.body.estado, "OK");
  assert.ok(!Number.isNaN(Date.parse(response.body.timestamp)));
});

test("GET /api/incidencias filtra por estado", async () => {
  const response = await request(app).get(
    "/api/incidencias?estado=abierta",
  );

  assert.equal(response.status, 200);
  assert.ok(response.body.length >= 1);
  assert.ok(response.body.every((item) => item.estado === "abierta"));
});

test("POST /api/incidencias crea una incidencia", async () => {
  const response = await request(app).post("/api/incidencias").send({
    codigo: "INC-003",
    titulo: "Equipo sin conexión",
    categoria: "hardware",
    prioridad: "alta",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.codigo, "INC-003");
  assert.equal(response.body.estado, "abierta");
  assert.ok(response.body.id > 0);
});

test("POST /api/incidencias rechaza datos inválidos", async () => {
  const response = await request(app).post("/api/incidencias").send({
    codigo: "INC-004",
    titulo: "abc",
    categoria: "otro",
    prioridad: "urgente",
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.error, "Solicitud inválida");
  assert.ok(response.body.detalles.length >= 3);
});

test("PUT /api/incidencias/:id actualiza prioridad y estado", async () => {
  const response = await request(app).put("/api/incidencias/1").send({
    prioridad: "baja",
    estado: "resuelta",
  });

  assert.equal(response.status, 200);
  assert.equal(response.body.prioridad, "baja");
  assert.equal(response.body.estado, "resuelta");
});

test("GET /api/incidencias/:id responde 404 para ID inexistente", async () => {
  const response = await request(app).get("/api/incidencias/999");

  assert.equal(response.status, 404);
  assert.equal(response.body.error, "No encontrado");
});

test("Rutas inexistentes responden 404 JSON", async () => {
  const response = await request(app).get("/api/ruta-inexistente");

  assert.equal(response.status, 404);
  assert.equal(response.body.error, "No encontrado");
});
