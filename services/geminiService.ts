
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function getRentalSupport(userMessage: string, context: string = "") {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          text: `You are a helpful rental assistant for 'TeslaRent Philly'. 
          Current context: ${context}. 
          Answer questions about renting our 2025 Tesla Model Y. 
          The location is 19104 Philadelphia. 
          Price: $100/day, $250 deposit, 600 miles/day limit, $0.48/extra mile.
          User says: ${userMessage}`
        }
      ],
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Support Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain. How else can I help you today?";
  }
}

export async function verifyLicenseImage(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
          { text: "Extract the name and expiration date from this driver license. Output JSON only." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            expiration: { type: Type.STRING },
            isExpired: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER }
          },
          required: ["name", "isExpired"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("License Verification Error:", error);
    return { name: "Verification Failed", isExpired: false, confidence: 0 };
  }
}
