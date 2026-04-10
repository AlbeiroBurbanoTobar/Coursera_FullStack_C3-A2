const app = require("./src/app");
const { connectMongo, DEFAULT_MONGO_URI } = require("./src/db/mongoose");

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  const mongoUri = process.env.MONGO_URI || DEFAULT_MONGO_URI;
  try {
    await connectMongo(mongoUri);
    // eslint-disable-next-line no-console
    console.log(`MongoDB conectado: ${mongoUri}`);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error al conectar MongoDB:", error.message);
  }

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
  });
}

bootstrap();
