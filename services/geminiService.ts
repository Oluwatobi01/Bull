import { GoogleGenAI, Type } from "@google/genai";
import { SentimentAnalysisResult, SentimentType } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getCryptoAdvisorResponse = async (
  message: string, 
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please check your configuration.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      messages: history,
      config: {
        systemInstruction: "You are BullCrypto, an expert cryptocurrency market analyst and advisor. You provide concise, data-driven insights. You are generally optimistic (bullish) but cautious about risks. Always remind users you are an AI and this is not financial advice.",
      },
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I'm having trouble connecting to the market data (AI Error).";
  }
};

export const analyzeMarketSentiment = async (text: string): Promise<SentimentAnalysisResult> => {
  if (!apiKey) {
    return {
      sentiment: SentimentType.NEUTRAL,
      confidence: 0,
      reasoning: "API Key missing."
    };
  }

  try {
    const prompt = `Analyze the sentiment of the following crypto-related text or coin name. 
    Determine if it is Bullish, Bearish, or Neutral. Provide a confidence score (0-100) and a brief reasoning.
    
    Text to analyze: "${text}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING, enum: [SentimentType.BULLISH, SentimentType.BEARISH, SentimentType.NEUTRAL] },
            confidence: { type: Type.INTEGER },
            reasoning: { type: Type.STRING }
          },
          required: ["sentiment", "confidence", "reasoning"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SentimentAnalysisResult;
    }
    
    throw new Error("Empty response");
  } catch (error) {
    console.error("Gemini Sentiment Error:", error);
    return {
      sentiment: SentimentType.NEUTRAL,
      confidence: 0,
      reasoning: "Failed to analyze sentiment due to an error."
    };
  }
};
