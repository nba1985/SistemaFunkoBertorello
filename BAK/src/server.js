const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });

const funkoRoutes = require("./routes/funkoRoutes");
const { probarConexion } = require("./controller/funkoController");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Sistema de Funkos funcionando");
});

app.get("/api/test-db", probarConexion);

app.use("/api/funkos", funkoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});