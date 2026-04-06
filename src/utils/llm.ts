import { ChatGroq } from "@langchain/groq";

export const llm = new ChatGroq({
  model: "llama3-8b-8192", // fast + free
  temperature: 0,
});