
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLearningRecommendation = async (instrument: string, level: string, interests: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Com base no instrumento ${instrument}, nível ${level} e interesses ${interests}, sugira um plano de estudo de micro-learning (aulas de 5-15 min) baseado em neurociência da música. Retorne apenas JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            planName: { type: Type.STRING },
            modules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  scienceFact: { type: Type.STRING }
                },
                required: ["title", "description", "duration", "scienceFact"]
              }
            }
          },
          required: ["planName", "modules"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Erro na recomendação Gemini:", error);
    return null;
  }
};

export const analyzePracticeFeedback = async (sessionData: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analise a seguinte sessão de prática musical: ${sessionData}. Forneça feedback encorajador baseado em ciência da prática deliberada.`,
  });
  return response.text;
};
