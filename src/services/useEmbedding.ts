import { embeddingModel } from "../db/embedding";


export const generateEmbeddings = async (chunks: string[]) => {
  return await embeddingModel.embedDocuments(chunks);
};