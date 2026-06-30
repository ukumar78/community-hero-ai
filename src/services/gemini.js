import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function analyzeImage(file) {
  // Convert image to Base64
  const bytes = await file.arrayBuffer();

  const base64 = btoa(
    new Uint8Array(bytes).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    contents: [
      {
        inlineData: {
          mimeType: file.type,
          data: base64,
        },
      },

      {
        text: `
You are an AI civic inspector.

Analyze this image and return:

Issue Type
Severity
Department
Short Description

Keep response under 80 words.
        `,
      },
    ],
  });

  return response.text;
} 