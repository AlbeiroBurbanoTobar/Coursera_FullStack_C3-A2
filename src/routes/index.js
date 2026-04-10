const express = require("express");
const Bicicleta = require("../models/bicicleta-memory");

const router = express.Router();

const mapCenter = [4.60971, -74.08175];

router.get("/", (req, res) => {
  const bicicletas = Bicicleta.all().map((bici) => bici.toJSON());

  res.send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Proyecto Node + Express + MongoDB</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 0; }
    header { background: #0d9488; color: #fff; padding: 1rem; }
    main { padding: 1rem; }
    #map { height: 70vh; border: 1px solid #ddd; border-radius: 8px; }
    .intro { margin-bottom: 1rem; }
  </style>
</head>
<body>
  <header>
    <h1>Welcome to Express</h1>
  </header>
  <main>
    <p class="intro">Mapa centrado en Bogota con marcadores de bicicletas cercanas.</p>
    <div id="map"></div>
  </main>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
  <script>
    const center = ${JSON.stringify(mapCenter)};
    const bicicletas = ${JSON.stringify(bicicletas)};

    const map = L.map("map").setView(center, 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    bicicletas.forEach((bici) => {
      L.marker(bici.ubicacion)
        .addTo(map)
        .bindPopup("Bici #" + bici.codigo + "<br/>" + bici.color + " - " + bici.modelo);
    });

    L.circle(center, { radius: 400, color: "#0d9488", fillOpacity: 0.12 }).addTo(map)
      .bindPopup("Centro del mapa: Bogota");
  </script>
</body>
</html>`);
});

module.exports = router;
