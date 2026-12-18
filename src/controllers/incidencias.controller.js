const incidenciaModel = require("../models/incidencia.model");

function validarCatalogo(valor, catalogo, nombreCampo) {
  if (!catalogo.includes(valor)) {
    return `El campo ${nombreCampo} debe ser uno de: ${catalogo.join(", ")}`;
  }
  return null;
}

function validarCreacion(datos) {
  const detalles = [];

  if (typeof datos.codigo !== "string" || datos.codigo.trim() === "") {
    detalles.push("El campo codigo es obligatorio");
  }
  if (typeof datos.titulo !== "string" || datos.titulo.trim().length < 5) {
    detalles.push("El campo titulo es obligatorio y debe tener al menos 5 caracteres");
  }

  if (typeof datos.categoria !== "string") {
    detalles.push("El campo categoria es obligatorio");
  } else {
    const error = validarCatalogo(
      datos.categoria,
      incidenciaModel.CATEGORIAS,
      "categoria",
    );
    if (error) detalles.push(error);
  }

  if (typeof datos.prioridad !== "string") {
    detalles.push("El campo prioridad es obligatorio");
  } else {
    const error = validarCatalogo(
      datos.prioridad,
      incidenciaModel.PRIORIDADES,
      "prioridad",
    );
    if (error) detalles.push(error);
  }

  return detalles;
}

function validarActualizacion(datos) {
  const detalles = [];

  if (datos.prioridad === undefined && datos.estado === undefined) {
    detalles.push("Debe enviar prioridad o estado");
  }

  if (datos.prioridad !== undefined) {
    const error = validarCatalogo(
      datos.prioridad,
      incidenciaModel.PRIORIDADES,
      "prioridad",
    );
    if (error) detalles.push(error);
  }

  if (datos.estado !== undefined) {
    const error = validarCatalogo(
      datos.estado,
      incidenciaModel.ESTADOS,
      "estado",
    );
    if (error) detalles.push(error);
  }

  return detalles;
}

function enviarErrorValidacion(res, detalles) {
  return res.status(400).json({
    error: "Solicitud inválida",
    detalles,
  });
}

function parsearId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function listar(req, res) {
  const { estado, categoria } = req.query;
  const detalles = [];

  if (estado !== undefined) {
    const error = validarCatalogo(estado, incidenciaModel.ESTADOS, "estado");
    if (error) detalles.push(error);
  }
  if (categoria !== undefined) {
    const error = validarCatalogo(
      categoria,
      incidenciaModel.CATEGORIAS,
      "categoria",
    );
    if (error) detalles.push(error);
  }

  if (detalles.length > 0) {
    return enviarErrorValidacion(res, detalles);
  }

  return res.status(200).json(incidenciaModel.listar({ estado, categoria }));
}

function obtenerPorId(req, res) {
  const id = parsearId(req.params.id);
  const incidencia = id === null ? null : incidenciaModel.obtenerPorId(id);

  if (!incidencia) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: "Incidencia no encontrada",
    });
  }

  return res.status(200).json(incidencia);
}

function crear(req, res) {
  const datos = req.body;
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return enviarErrorValidacion(res, ["El cuerpo debe ser un objeto JSON"]);
  }

  const detalles = validarCreacion(datos);
  if (detalles.length > 0) {
    return enviarErrorValidacion(res, detalles);
  }

  const incidencia = incidenciaModel.crear(datos);
  return res.status(201).json(incidencia);
}

function actualizar(req, res) {
  const id = parsearId(req.params.id);
  if (id === null) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: "Incidencia no encontrada",
    });
  }

  const datos = req.body;
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return enviarErrorValidacion(res, ["El cuerpo debe ser un objeto JSON"]);
  }

  const detalles = validarActualizacion(datos);
  if (detalles.length > 0) {
    return enviarErrorValidacion(res, detalles);
  }

  const incidencia = incidenciaModel.actualizar(id, datos);
  if (!incidencia) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: "Incidencia no encontrada",
    });
  }

  return res.status(200).json(incidencia);
}

module.exports = {
  listar,
  obtenerPorId,
  crear,
  actualizar,
};
