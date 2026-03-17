import { CloudClient } from "chromadb";
import dotenv from "dotenv";

dotenv.config();

export const client = new CloudClient({
  apiKey: process.env.CHROMADB_API,
  tenant: process.env.CHROMADB_TENANT,
  database: process.env.CHROMADB_DATABASE
  
});