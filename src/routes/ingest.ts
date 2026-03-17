import express from "express";
import crypto from "crypto"
import { ingestDocuments } from "../controllers/ingestion";

const router = express.Router();

// POST route for ingestion
router.post("/ingest", ingestDocuments);

export default router;