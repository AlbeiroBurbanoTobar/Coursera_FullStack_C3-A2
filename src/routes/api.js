const express = require("express");
const BicicletaModel = require("../models/bicicleta");

const router = express.Router();

function toApiFormat(doc) {
  return {
    codigo: doc.codigo,
    color: doc.color,
    modelo: doc.modelo,
    ubicacion: doc.ubicacion
  };
}

router.get("/bicicletas", async (_req, res) => {
  try {
    const bicis = await BicicletaModel.find().sort({ codigo: 1 });
    return res.json({ bicicletas: bicis.map(toApiFormat) });
  } catch (error) {
    return res.status(500).json({ error: "No fue posible consultar MongoDB", detail: error.message });
  }
});

router.get("/bicicletas/:codigo", async (req, res) => {
  try {
    const bici = await BicicletaModel.findOne({ codigo: Number(req.params.codigo) });
    if (!bici) {
      return res.status(404).json({ error: "Bicicleta no encontrada" });
    }
    return res.json({ bicicleta: toApiFormat(bici) });
  } catch (error) {
    return res.status(500).json({ error: "No fue posible consultar MongoDB", detail: error.message });
  }
});

router.post("/bicicletas", async (req, res) => {
  try {
    const { codigo, color, modelo, lat, lng } = req.body;
    if ([codigo, color, modelo, lat, lng].some((v) => v === undefined || v === null)) {
      return res.status(400).json({ error: "Faltan datos: codigo, color, modelo, lat, lng" });
    }

    const bici = await BicicletaModel.create({
      codigo: Number(codigo),
      color,
      modelo,
      ubicacion: [Number(lat), Number(lng)]
    });

    return res.status(201).json({ bicicleta: toApiFormat(bici) });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ error: "Ya existe una bicicleta con ese codigo" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "No fue posible guardar en MongoDB", detail: error.message });
  }
});

router.put("/bicicletas/:codigo", async (req, res) => {
  try {
    const { color, modelo, lat, lng } = req.body;
    const updateData = {};
    if (color !== undefined) updateData.color = color;
    if (modelo !== undefined) updateData.modelo = modelo;
    if (lat !== undefined && lng !== undefined) updateData.ubicacion = [Number(lat), Number(lng)];

    const bici = await BicicletaModel.findOneAndUpdate(
      { codigo: Number(req.params.codigo) },
      updateData,
      { returnDocument: "after", runValidators: true }
    );

    if (!bici) {
      return res.status(404).json({ error: "Bicicleta no encontrada" });
    }

    return res.json({ bicicleta: toApiFormat(bici) });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "No fue posible actualizar en MongoDB", detail: error.message });
  }
});

router.delete("/bicicletas/:codigo", async (req, res) => {
  try {
    const deleted = await BicicletaModel.findOneAndDelete({ codigo: Number(req.params.codigo) });
    if (!deleted) {
      return res.status(404).json({ error: "Bicicleta no encontrada" });
    }
    return res.json({ deleted: toApiFormat(deleted) });
  } catch (error) {
    return res.status(500).json({ error: "No fue posible eliminar en MongoDB", detail: error.message });
  }
});

router.get("/bicicletas-db", async (req, res) => {
  try {
    const bicis = await BicicletaModel.find().lean();
    return res.json({ bicicletas: bicis });
  } catch (error) {
    return res.status(500).json({ error: "No fue posible consultar MongoDB", detail: error.message });
  }
});

module.exports = router;
