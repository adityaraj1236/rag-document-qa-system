import { CloudClient } from "chromadb";
import dotenv from "dotenv";
import path from "path";


dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

console.log("🔥 CONFIG LOADED");
console.log("API:", process.env.CHROMADB_API);

export const client = new CloudClient({
  apiKey: process.env.CHROMADB_API!,
  tenant: process.env.CHROMADB_TENANT!,
  database: process.env.CHROMADB_DATABASE!,
});