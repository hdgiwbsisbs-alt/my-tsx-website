
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCelebrationMessage = async (prizeName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, extremely exciting and enthusiastic 1-sentence congratulatory message for someone who just won a ${prizeName} on a spin wheel game. Mention that their luck is incredible.`,
      config: {
        maxOutputTokens: 50,
        temperature: 0.9,
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return `CONGRATULATIONS! You just won the incredible ${prizeName}! What a legendary win!`;
  }
};

export const getDailyPrediction = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a short, mystical and encouraging 'daily luck prediction' for a user about to play a mobile phone giveaway spin wheel. Maximum 15 words.",
      config: {
        maxOutputTokens: 40,
        temperature: 0.8,
      },
    });
    return response.text.trim();
  } catch (error) {
    return "The stars are aligned for a massive technology upgrade today!";
  }
};
