const express = require("express");
const morgan = require("morgan");
const Bicicleta = require("./models/bicicleta-memory");
const indexRouter = require("./routes/index");
const apiRouter = require("./routes/api");

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Bicicletas cercanas al centro de Bogota.
if (Bicicleta.all().length === 0) {
  Bicicleta.create(1, "Roja", "Urbana", [4.6111, -74.0824]);
  Bicicleta.create(2, "Azul", "Montana", [4.6079, -74.0799]);
}

app.use("/", indexRouter);
app.use("/api", apiRouter);

app.get("/health", (_req, res) => {
  res.json({ ok: true, message: "Servidor funcionando correctamente" });
});

module.exports = app;
