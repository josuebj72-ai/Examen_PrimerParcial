const express = require("express");
const logger = require("./middleware/logger");
const incidenciasRouter = require("./routes/incidencias.routes");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    servicio: "incidencias-api",
    estado: "OK",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/incidencias", incidenciasRouter);

app.use((_req, res) => {
  res.status(404).json({
    error: "No encontrado",
    mensaje: "La ruta solicitada no existe",
  });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      error: "Solicitud inválida",
      detalles: ["El cuerpo JSON no es válido"],
    });
  }

  console.error(error);
  return res.status(500).json({
    error: "Error interno del servidor",
  });
});

module.exports = app;
