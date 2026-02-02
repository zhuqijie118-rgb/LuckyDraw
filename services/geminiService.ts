
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePairBlessing(from: string, to: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, creative, and lucky blessing for a drawing event. 
                 Context: ${from} has drawn ${to} in a secret gift/lottery event.
                 Tone: Friendly, fun, and auspicious.
                 Length: Max 20 words.
                 Language: Chinese (simplified).`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    
    return response.text?.trim() || "祝你们好运连连！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "祝大家在这个活动中收获快乐！";
  }
}
