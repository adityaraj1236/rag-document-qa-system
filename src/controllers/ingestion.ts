import { Request, Response } from "express";

export const ingestDocuments = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({
        message: "No documents uploaded",
      });
    }

    // Example: loop through files
    for (const file of files) {
      console.log("Processing file:", file.originalname);

      // yahan tu karega:
      // pdf parse → text extract → chunk → queue
    }

    return res.status(202).json({
      message: "Documents received. Processing started.",
      count: files.length,
    });

  } catch (error) {
    console.error("Error ingesting documents:", error);

    return res.status(500).json({
      message: "Failed to ingest documents",
    });
  }
};