const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal (para verificar que el servidor funciona)
app.get("/", (req, res) => {
  res.send("Servidor GameTracker funcionando!");
});

// Ruta del archivo JSON donde se guardarán los juegos
const gamesFile = path.join(__dirname, "data", "games.json");

// Obtener todos los juegos
app.get("/games", (req, res) => {
  const data = fs.readFileSync(gamesFile, "utf8");
  const games = JSON.parse(data);
  res.json(games);
});

// Agregar un nuevo juego
app.post("/games", (req, res) => {
  const newGame = req.body;

  const data = fs.readFileSync(gamesFile, "utf8");
  const games = JSON.parse(data);

  newGame.id = Date.now(); // Generar ID único

  games.push(newGame);

  fs.writeFileSync(gamesFile, JSON.stringify(games, null, 2));
  res.json({ message: "Juego agregado correctamente", game: newGame });
});

// Actualizar un juego existente
app.put("/games/:id", (req, res) => {
  const id = Number(req.params.id);
  const updatedGame = req.body;

  const data = fs.readFileSync(gamesFile, "utf8");
  let games = JSON.parse(data);

  games = games.map((game) =>
    game.id === id ? { ...game, ...updatedGame } : game
  );

  fs.writeFileSync(gamesFile, JSON.stringify(games, null, 2));
  res.json({ message: "Juego actualizado con éxito" });
});

// Eliminar un juego
app.delete("/games/:id", (req, res) => {
  const id = Number(req.params.id);

  const data = fs.readFileSync(gamesFile, "utf8");
  let games = JSON.parse(data);

  games = games.filter((game) => game.id !== id);

  fs.writeFileSync(gamesFile, JSON.stringify(games, null, 2));
  res.json({ message: "Juego eliminado correctamente" });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});