import fs from "fs";
import { unstructuredClient } from "../config/unstructured";
import { Strategy } from "unstructured-client/sdk/models/shared";
import path from "path";

type UnstructuredElement = {
  type?: string;
  text?: string;
  metadata?: Record<string, any>;
};

export const parseDocument = async (
  fullPath: string
): Promise<UnstructuredElement[]> => {
  try {
    console.log("📄 FILE PATH:", fullPath);

    // ✅ Read file
    const fileBuffer = fs.readFileSync(fullPath);
    console.log("📦 Buffer size:", fileBuffer.length);

    // ✅ Check API key
    console.log(
      "🔑 UNSTRUCTURED KEY:",
      process.env.UNSTRUCTURED_API_KEY ? "Loaded ✅" : "Missing ❌"
    );

    // ✅ Minimal + safe request
    const response = await unstructuredClient.general.partition({
      partitionParameters: {
        files: {
          content: fileBuffer,
          fileName: path.basename(fullPath), // ✅ correct
        },
        strategy: Strategy.Auto, // ✅ stable
        languages: ["eng"],
      },
    });

    // ✅ Full debug
    console.log(
      "📥 FULL RESPONSE:",
      JSON.stringify(response.slice(0, 20), null, 2)
    );

    // ✅ Extract elements safely
  const elements: UnstructuredElement[] = Array.isArray(response)
  ? (response as UnstructuredElement[])
  : (response as any)?.elements ||
    (response as any)?.body?.elements ||
    [];
    console.log("🧩 Raw elements count:", elements.length);

    // ✅ Clean text elements
    const cleanedElements = elements.filter(
      (el) =>
        typeof el?.text === "string" &&
        el.text.trim().length > 0
    );

    console.log("✅ Cleaned elements count:", cleanedElements.length);

    return cleanedElements;
  } catch (error: any) {
    console.log("❌ Error parsing document:", error?.message || error);
    return [];
  }
};