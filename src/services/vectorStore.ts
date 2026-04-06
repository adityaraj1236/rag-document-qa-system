import { client } from "../db/config";

export async function storeEmbeddings(
  chunks: string[],
  embeddings: number[][],
  fileName: string
) {
  const collection = await client.getOrCreateCollection({
    name: "documents",
    embeddingFunction: undefined, // We are providing pre-computed embeddings
  });

  await collection.add({
    ids: chunks.map((_, i) => `doc-${fileName}-${i}`),
    embeddings,
    documents: chunks,
    metadatas: chunks.map((_, i) => ({
      source: fileName,
      chunkIndex: i,
    })),
  });

  console.log("Stored in Chroma");
}