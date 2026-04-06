import { UnstructuredClient } from "unstructured-client";
import dotenv from "dotenv";
import path from "path";

// dotenv.config({ path: path.resolve(process.cwd(), ".env") }); // ✅ yeh add karo

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const key = process.env.UNSTRUCTURED_API_KEY;
const url = process.env.UNSTRUCTURED_API_URL;

export const unstructuredClient = new UnstructuredClient({
  serverURL: url,
  security: {
    apiKeyAuth: key,
  },
});