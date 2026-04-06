// @ts-ignore
import BM25 from "wink-bm25-text-search";
import winkNLP from "wink-nlp";
import model from "wink-eng-lite-web-model";

const nlp = winkNLP(model);
export const bm25 = BM25();

bm25.defineConfig({
  fldWeights: { text: 1 },
});

const prepTask = (text: string): string[] => {
  const tokens: string[] = [];

  nlp.readDoc(text)
    .tokens()
    .each((t: any) => {
      tokens.push(t.out()); // basic tokenization
    });

  return tokens;
};

bm25.definePrepTasks([prepTask]);


export const initializeBM25 = (docs: { id: string; text: string }[]) => {
  docs.forEach((doc) => {
    bm25.addDoc({ text: doc.text }, doc.id);
  });

  bm25.consolidate();
};


export const bm25Search = (query: string) => {
  const results = bm25.search(query);

  // optional: clean format
  return results.map(([id, score]: [string, number]) => ({
    id,
    score,
  }));
};