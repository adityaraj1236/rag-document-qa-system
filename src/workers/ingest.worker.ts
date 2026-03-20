import { Worker } from "bullmq";
import fs from "fs";

const worker = new Worker(
  "document-ingestion",
  async (job) => {
    const { filePath, fileName } = job.data;

    console.log("Processing:", fileName);

    // 1. Read file
    const fileBuffer = fs.readFileSync(filePath);

    // 2. Extract text (dummy for now)
    const text = fileBuffer.toString();

    // 3. Chunk
    const chunks = splitText(text);

    // 4. Embedding
    const embeddings = await generateEmbeddings(chunks);

    // 5. Store
    await storeEmbeddings(chunks, embeddings);

    console.log("Done:", fileName);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  }
);