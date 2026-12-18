const CATEGORIAS = ["red", "software", "hardware"];
const PRIORIDADES = ["baja", "media", "alta"];
const ESTADOS = ["abierta", "resuelta"];

const incidencias = [
  {
    id: 1,
    codigo: "INC-001",
    titulo: "Problema de red",
    categoria: "red",
    prioridad: "alta",
    estado: "abierta",
    fechaRegistro: "2026-12-18T09:00:00.000Z",
  },
  {
    id: 2,
    codigo: "INC-002",
    titulo: "Software lento",
    categoria: "software",
    prioridad: "media",
    estado: "resuelta",
    fechaRegistro: "2026-12-18T09:05:00.000Z",
  },
];

let siguienteId = 3;

function listar(filtros = {}) {
  return incidencias.filter((incidencia) => {
    const coincideEstado =
      !filtros.estado || incidencia.estado === filtros.estado;
    const coincideCategoria =
      !filtros.categoria || incidencia.categoria === filtros.categoria;

    return coincideEstado && coincideCategoria;
  });
}

function obtenerPorId(id) {
  return incidencias.find((incidencia) => incidencia.id === id);
}

function crear(datos) {
  const incidencia = {
    id: siguienteId++,
    codigo: datos.codigo.trim(),
    titulo: datos.titulo.trim(),
    categoria: datos.categoria,
    prioridad: datos.prioridad,
    estado: "abierta",
    fechaRegistro: new Date().toISOString(),
  };

  incidencias.push(incidencia);
  return incidencia;
}

function actualizar(id, datos) {
  const incidencia = obtenerPorId(id);
  if (!incidencia) {
    return null;
  }

  if (datos.prioridad !== undefined) {
    incidencia.prioridad = datos.prioridad;
  }
  if (datos.estado !== undefined) {
    incidencia.estado = datos.estado;
  }

  return incidencia;
}

module.exports = {
  CATEGORIAS,
  PRIORIDADES,
  ESTADOS,
  listar,
  obtenerPorId,
  crear,
  actualizar,
};
