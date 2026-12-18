const express = require("express");
const controller = require("../controllers/incidencias.controller");

const router = express.Router();

router.get("/", controller.listar);
router.get("/:id", controller.obtenerPorId);
router.post("/", controller.crear);
router.put("/:id", controller.actualizar);

module.exports = router;
