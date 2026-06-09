const express = require("express");
const router = express.Router();

const {
  obtenerFunkos,
  crearFunko,
  eliminarFunko,
} = require("../controller/funkoController");

router.get("/", obtenerFunkos);
router.post("/", crearFunko);
router.delete("/:id", eliminarFunko);

module.exports = router;