const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const BicicletaModel = require("../../src/models/bicicleta");
const { connectMongo, disconnectMongo } = require("../../src/db/mongoose");

describe("Modelo Bicicleta con persistencia", () => {
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await connectMongo(mongoServer.getUri());
  });

  afterEach(async () => {
    await BicicletaModel.deleteMany({});
  });

  afterAll(async () => {
    await disconnectMongo();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  test("guarda una bicicleta en Mongo y la recupera", async () => {
    const bici = new BicicletaModel({
      codigo: 100,
      color: "Amarilla",
      modelo: "Ciudad",
      ubicacion: [4.6097, -74.0817]
    });

    await bici.save();

    const encontrada = await BicicletaModel.findOne({ codigo: 100 });

    expect(encontrada).not.toBeNull();
    expect(encontrada.color).toBe("Amarilla");
    expect(encontrada.modelo).toBe("Ciudad");
  });

  test("actualiza una bicicleta persistida", async () => {
    await BicicletaModel.create({
      codigo: 200,
      color: "Blanca",
      modelo: "Montana",
      ubicacion: [4.611, -74.082]
    });

    await BicicletaModel.updateOne({ codigo: 200 }, { color: "Negra" });
    const actualizada = await BicicletaModel.findOne({ codigo: 200 });

    expect(actualizada.color).toBe("Negra");
  });

  test("elimina una bicicleta persistida", async () => {
    await BicicletaModel.create({
      codigo: 300,
      color: "Naranja",
      modelo: "Hibrida",
      ubicacion: [4.607, -74.08]
    });

    await BicicletaModel.deleteOne({ codigo: 300 });
    const encontrada = await BicicletaModel.findOne({ codigo: 300 });

    expect(encontrada).toBeNull();
  });

  test("mantiene documentos en la coleccion durante la sesion activa", async () => {
    await BicicletaModel.create({
      codigo: 400,
      color: "Gris",
      modelo: "Ruta",
      ubicacion: [4.615, -74.085]
    });
    await BicicletaModel.create({
      codigo: 401,
      color: "Azul",
      modelo: "Plegable",
      ubicacion: [4.616, -74.086]
    });

    const coleccion = mongoose.connection.collection("bicicletas");
    const documentos = await coleccion.find({}).toArray();

    expect(documentos).toHaveLength(2);
  });
});
