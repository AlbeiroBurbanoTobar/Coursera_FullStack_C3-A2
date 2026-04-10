const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app");
const BicicletaModel = require("../src/models/bicicleta");
const { connectMongo, disconnectMongo } = require("../src/db/mongoose");

describe("API Bicicletas CRUD", () => {
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await connectMongo(mongoServer.getUri());
  });

  beforeEach(() => {
    return BicicletaModel.insertMany([
      { codigo: 1, color: "Roja", modelo: "Urbana", ubicacion: [4.6111, -74.0824] },
      { codigo: 2, color: "Azul", modelo: "Montana", ubicacion: [4.6079, -74.0799] }
    ]);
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

  test("GET /api/bicicletas devuelve todas las bicicletas", async () => {
    const response = await request(app).get("/api/bicicletas");

    expect(response.status).toBe(200);
    expect(response.body.bicicletas).toHaveLength(2);
  });

  test("GET /api/bicicletas/:codigo devuelve una bicicleta por codigo", async () => {
    const response = await request(app).get("/api/bicicletas/1");

    expect(response.status).toBe(200);
    expect(response.body.bicicleta.codigo).toBe(1);
    expect(response.body.bicicleta.color).toBe("Roja");
  });

  test("POST /api/bicicletas crea una bicicleta nueva", async () => {
    const payload = {
      codigo: 3,
      color: "Verde",
      modelo: "Plegable",
      lat: 4.6104,
      lng: -74.083
    };

    const response = await request(app).post("/api/bicicletas").send(payload);

    expect(response.status).toBe(201);
    expect(response.body.bicicleta.codigo).toBe(3);
    const allDocs = await BicicletaModel.find();
    expect(allDocs).toHaveLength(3);
  });

  test("PUT /api/bicicletas/:codigo actualiza una bicicleta", async () => {
    const payload = {
      color: "Negra",
      modelo: "Ruta",
      lat: 4.6123,
      lng: -74.08
    };

    const response = await request(app).put("/api/bicicletas/2").send(payload);

    expect(response.status).toBe(200);
    expect(response.body.bicicleta.color).toBe("Negra");
    expect(response.body.bicicleta.modelo).toBe("Ruta");
    expect(response.body.bicicleta.ubicacion).toEqual([4.6123, -74.08]);
  });

  test("DELETE /api/bicicletas/:codigo elimina una bicicleta", async () => {
    const response = await request(app).delete("/api/bicicletas/1");

    expect(response.status).toBe(200);
    const allDocs = await BicicletaModel.find();
    expect(allDocs).toHaveLength(1);
    const deleted = await BicicletaModel.findOne({ codigo: 1 });
    expect(deleted).toBeNull();
  });
});
