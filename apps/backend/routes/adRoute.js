import express from "express";
import { serveAd } from "../controllers/adController.js";

const router = express.Router();

router.post("/", serveAd);

export default router;
