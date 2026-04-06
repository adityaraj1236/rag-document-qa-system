import express from "express";
import { embeddingModel } from "../db/embedding";
import { client } from "../db/config";
import { bm25Search } from "../utils/bm25";
import { ChatOpenAI } from "@langchain/openai";
import { systemPrompt } from "../prompt/systemPrompt";
import { judgePrompt } from "../prompt/judgePrompt";
import { llm } from "../utils/llm";




export const searchQuery = async (req: express.Request, res: express.Response) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({
        message: "Query is required",
      });
    }

    //   Embedding
    const queryEmbedding = await embeddingModel.embedQuery(query);

    const collection = await client.getOrCreateCollection({
      name: "documents",
    });

    const denseResults = await collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: 5,
    });

    const denseIds = denseResults.ids?.[0] || [];

    const dense = denseIds.map((id: string, index: number) => ({
      id,
      score: 1 / (index + 1),
    }));

    //  BM25
    const sparseResults = bm25Search(query);

    //  RRF
    const k = 60;
    const finalScores: Record<string, number> = {};

    const addToScores = (
      results: { id: string; score: number }[],
      weight: number
    ) => {
      results.forEach((item, index) => {
        const rankScore = (1 / (k + index + 1)) * weight;
        finalScores[item.id] = (finalScores[item.id] || 0) + rankScore;
      });
    };

    addToScores(dense, 1);
    addToScores(sparseResults, 2);

    const finalResults = Object.entries(finalScores)
      .map(([id, score]) => ({ id, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    //  GET ACTUAL TEXT (RAG STEP)

    const ids = finalResults.map((r) => r.id);

    const docs = await collection.get({
      ids,
      include: ["documents"],
    });

    // ⚠️ FIX flatten
    const contexts = (docs.documents?.[0] || []) as String[];

    const contextText = contexts.join("\n\n");

    const prompt = systemPrompt(contextText, query);

    const answer = await llm.invoke(prompt);

   
    const judgeInput = judgePrompt(
      contextText,
      query,
      answer.content as string
    );

    const evaluation = await llm.invoke(judgeInput);

    //  FINAL RESPONSE

    return res.status(200).json({
      message: "RAG response",
      query,
      answer: answer.content,
      evaluation: evaluation.content, 
      sources: finalResults,
    });

  } catch (error) {
    console.error("Error processing query:", error);
    return res.status(500).json({
      message: "Failed to process query",
    });
  }
};