
import { GoogleGenAI, Type } from "@google/genai";

export const translateSRT = async (
  content: string,
  sourceLang: string,
  targetLang: string,
  context: string = "",
  apiKey: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are an expert subtitle localization specialist.
    Translate the provided SRT (SubRip) file from ${sourceLang} to ${targetLang}.
    
    CRITICAL RULES:
    1. Preserve ALL index numbers (1, 2, 3...) and timecodes (00:00:00,000 --> 00:00:00,000) exactly.
    2. Maintain subtitle line breaks and original pacing.
    3. Context/Tone Note: ${context || "Natural conversational tone"}.
    4. Output ONLY the raw SRT content. Do not include markdown headers or code blocks.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: content,
      config: {
        systemInstruction,
        temperature: 0.1,
      },
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini SRT Translation Error:", error);
    throw new Error("SRT Translation failed. Please check file content and API key.");
  }
};

export const translateCSVRows = async (
  texts: string[],
  sourceLang: string,
  targetLang: string,
  context: string = "",
  apiKey: string
): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3-flash-preview";

  const response = await ai.models.generateContent({
    model,
    contents: `Translate this list of texts from ${sourceLang} to ${targetLang}: ${JSON.stringify(texts)}`,
    config: {
      systemInstruction: `
        You are a technical localization engine.
        Translate a JSON array of strings while preserving the exact array length and ordering.
        Context: ${context || "General UI/Media strings"}.
        Output must be a valid JSON array of strings.
      `,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
    },
  });

  try {
    const result = JSON.parse(response.text || "[]");
    return result;
  } catch (e) {
    console.error("Failed to parse Gemini JSON response", e);
    return texts.map(() => "Translation Error");
  }
};
