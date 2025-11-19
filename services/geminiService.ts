import { GoogleGenAI, Type } from "@google/genai";
import { KnowledgeResponse } from "../types";

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateKnowledge = async (topic: string): Promise<KnowledgeResponse> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Create a fun and educational knowledge card about the topic: "${topic}".
    The output must be in Hebrew (Ivrit).
    Include:
    1. A catchy title.
    2. A concise summary (max 3 sentences).
    3. Three interesting "Did you know?" facts.
    4. A multiple-choice trivia question related to the topic with 4 options and the index of the correct answer.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A catchy title in Hebrew" },
          summary: { type: Type.STRING, description: "A short summary in Hebrew" },
          facts: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 3 interesting facts in Hebrew"
          },
          quiz: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "A trivia question in Hebrew" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of 4 possible answers strings"
              },
              correctAnswerIndex: { 
                type: Type.INTEGER,
                description: "The zero-based index of the correct option"
              }
            },
            required: ["question", "options", "correctAnswerIndex"]
          }
        },
        required: ["title", "summary", "facts", "quiz"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No data returned from Gemini");
  }

  try {
    return JSON.parse(text) as KnowledgeResponse;
  } catch (e) {
    console.error("Failed to parse JSON:", e);
    throw new Error("Failed to parse response from AI");
  }
};