export const systemPrompt = (context: string, query: string) => `
You are an AI assistant.

Answer ONLY from the context.

Context:
${context}

Question:
${query}
`;