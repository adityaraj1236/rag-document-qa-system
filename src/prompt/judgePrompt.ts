export const judgePrompt = (
  context: string,
  question: string,
  answer: string
) => `
You are an evaluator.

Evaluate the answer based on context.

Return JSON:
{
  "correct": true/false,
  "score": 0-10,
  "reason": "..."
}

Context:
${context}

Question:
${question}

Answer:
${answer}
`;