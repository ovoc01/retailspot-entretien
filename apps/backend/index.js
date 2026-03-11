import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import campaignRoutes from "./routes/campaignRoute.js";
import adRoutes from "./routes/adRoute.js";
import statsRoutes from "./routes/statsRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/adtech";

app.use(express.json());
app.use(cors());

app.use("/campaigns", campaignRoutes);
app.use("/serve-ad", adRoutes);
app.use("/stats", statsRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Le backend AdTech fonctionne !" });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(" Connecté avec succès à MongoDB");
    app.listen(PORT, () => {
      console.log(` Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error(" Erreur de connexion MongoDB:", err));
