require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middlewares = fonctions exécutées avant chaque route
app.use(cors());          // autorise React à appeler l'API
app.use(express.json());  // permet de lire le JSON envoyé par React

// Route de test
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend opérationnel" });
});

const taskRoutes = require("./routes/tasks");
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5001;

// On se connecte à MongoDB, puis on démarre le serveur
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connecté ✅");
    app.listen(PORT, () =>
      console.log(`Serveur démarré sur http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Erreur de connexion MongoDB :", err.message);
    process.exit(1);
  });