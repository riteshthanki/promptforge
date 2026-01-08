
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const refinePrompt = async (userInput: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a world-class Prompt Engineer. Your task is to take a basic user request and turn it into a "Mega Prompt" that follows industry best practices (Role, Context, Task, Constraints, Output Format).
    
    User Request: "${userInput}"
    
    Return ONLY the refined prompt text in a clean format.`,
    config: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
    }
  });

  return response.text || "Failed to generate refined prompt.";
};

export const startVideoGeneration = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: aspectRatio
    }
  });
  return operation;
};

export const pollVideoOperation = async (operationId: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const operation = await ai.operations.getVideosOperation({ operation: operationId });
  return operation;
};

export const generateCategories = async (content: string): Promise<string[]> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Categorize the following prompt into 2-3 single-word tags: "${content}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return ["General"];
  }
};
