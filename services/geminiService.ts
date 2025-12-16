import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is handled safely in production

export const getGameRecommendation = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "AI Assistant is currently offline (Missing API Key).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a hardcore gaming assistant for a gaming cafe called 'CyberZone'. 
      The user is asking: "${query}". 
      Keep the answer short, exciting, and relevant to gaming. 
      Mention that we have high-end PCs (RTX 5070) and PS5s if relevant.
      Do not format with Markdown, just plain text or simple spacing.`
    });

    return response.text || "Sorry, I lagged out. Try again!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connection error. Please try again later.";
  }
};