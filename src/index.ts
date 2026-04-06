import express from "express";
import cors from "cors";
import { createServer } from "http";
import dotenv from "dotenv";
import { Queue } from "bullmq";
import ingestRoutes from "./routes/ingest";
import queryRoutes from "./routes/query";

// Bull Board imports
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", ingestRoutes);
app.use("/api" , queryRoutes);
const PORT = process.env.PORT || 3000;
const server = createServer(app);

export const ingestQueue = new Queue("document-ingestion", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [new BullMQAdapter(ingestQueue)],
  serverAdapter,
});


app.use("/admin/queues", serverAdapter.getRouter());


app.get("/", (req, res) => {
  res.send("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Bull Board UI: http://localhost:${PORT}/admin/queues`);
});