import { Request, Response } from "express";
import { Queue } from "bullmq";
import { ingestQueue } from "..";



export const ingestDocuments = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({
        message: "No documents uploaded",
      });
    }

    for (const file of files) {
      console.log("Queueing file:", file.originalname);

      await ingestQueue.add("process-pdf", {
        filePath: file.path,
        fileName: file.originalname,
      });
    }

    return res.status(202).json({
      message: "Documents received. Processing started.",
      count: files.length,
    });

    //now the worker will pick up the job and process the document
    

  } catch (error) {
    console.error("Error ingesting documents:", error);

    return res.status(500).json({
      message: "Failed to ingest documents",
    });
  }
};