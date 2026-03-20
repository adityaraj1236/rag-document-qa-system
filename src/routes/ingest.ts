import express from "express";
import crypto from "crypto"
import { ingestDocuments } from "../controllers/ingestion";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// POST route for ingestion
router.post("/ingest", upload.array("files"), ingestDocuments);

export default router;