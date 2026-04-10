const mongoose = require("mongoose");

const bicicletaSchema = new mongoose.Schema(
  {
    codigo: { type: Number, required: true, unique: true },
    color: { type: String, required: true },
    modelo: { type: String, required: true },
    ubicacion: {
      type: [Number],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length === 2,
        message: "La ubicacion debe tener [lat, lng]"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bicicleta", bicicletaSchema);
