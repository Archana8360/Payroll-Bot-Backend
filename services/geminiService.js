// backend/services/geminiService.js
import genAI from "../config/geminiClient.js";
import { getKnowledgeBaseText } from "../data/payrollQA.js";

export async function askGemini(question) {
  try {
    const prompt = `
You are a concise payroll assistant. Use only the following Fact Sheet to answer.

Fact Sheet:
${await getKnowledgeBaseText()}

Question: ${question}
`;

    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    // Access text output
    const text = result.response?.candidates?.[0]?.content?.parts?.[0]?.text
      || result.text
      || "I'm not sure based on the provided fact sheet.";

    return text;
  } catch (error) {
    console.error("Error from Gemini:", error);
    return "I'm having trouble connecting to my knowledge base.";
  }
}
