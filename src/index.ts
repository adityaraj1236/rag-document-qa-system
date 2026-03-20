import express from "express";
import cors from "cors";
import { createServer } from "http";
import dotenv from "dotenv";
import { Queue } from "bullmq";
import ingestRoutes from "./routes/ingest";

// Bull Board imports
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", ingestRoutes);

const PORT = process.env.PORT || 3000;
const server = createServer(app);

// 🔥 Queue create kar
export const ingestQueue = new Queue("document-ingestion", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

// 🔥 Bull Board setup
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [new BullMQAdapter(ingestQueue)],
  serverAdapter,
});

// 🔥 IMPORTANT: route mount kar
app.use("/admin/queues", serverAdapter.getRouter());

// Normal route
app.get("/", (req, res) => {
  res.send("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Bull Board UI: http://localhost:${PORT}/admin/queues`);
});