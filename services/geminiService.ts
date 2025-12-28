import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export const getDesignAdvice = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
You are a professional celebrity nail technician for "The Pixi Dust".

A client is asking for nail design advice.

Client request:
"${userPrompt}"

Suggest:
1. Recommended base color
2. Shape and length
3. Accents (glitter, gems, 3D art)
4. Mood/Vibe

Keep it friendly, luxurious, and encouraging.
Limit to 3 short paragraphs.
              `,
            },
          ],
        },
      ],
    });

    // ✅ CORRECT FOR @google/genai
    return response.text ?? "I'm having a bit of trouble right now, but let's create something beautiful soon ✨";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble right now, but let's create something beautiful soon ✨";
  }
};
