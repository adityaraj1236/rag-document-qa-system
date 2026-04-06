import { Worker } from "bullmq";
import { parseDocument } from "../services/parseDocument"; 
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { generateEmbeddings } from "../services/useEmbedding";
import { storeEmbeddings } from "../services/vectorStore";
import { bm25 } from "../utils/bm25";
import dotenv from "dotenv";
import path from "path";
dotenv.config();

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});




const worker = new Worker(
  "document-ingestion",
  async (job) => {
    const { filePath, fileName } = job.data;
    const fullPath = path.join(process.cwd(), filePath);

    console.log("Processing:", fileName);

    const elements = await parseDocument(fullPath);


    const text = elements.map((el) => el.text).join("\n");


    const chunks = await splitter.splitText(text);


    const embeddings = await generateEmbeddings(chunks);

       chunks.forEach((chunk, i) => {
      bm25.addDoc(
        { text: chunk },
        `${fileName}-${i}` // unique id
      );
    });

    bm25.consolidate();


    await storeEmbeddings(chunks, embeddings ,fileName);

    console.log("Done:", fileName);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  }
);