
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function translate(text) {
  if (!text || typeof text !== "string") return text;

  const input = text.trim();
  if (!input) return text;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Convert the following text into natural, clear Hindi written in Devanagari script.

Rules:
- Translate English into Hindi.
- Convert Hinglish and Roman Hindi into proper Hindi script.
- If text contains mixed English and Hindi, convert it into natural Hindi.
- Preserve the original meaning and intent.
- Keep names, numbers, mobile numbers, email addresses and technical identifiers unchanged.
- Do not add explanations or extra information.
- Return only the translated text.

Text:
${input}`,
    });

    return response.text?.trim() || input;
  } catch (error) {
    console.error("Hindi Translation Error:", error.message);
    throw new Error("Hindi translation failed");
  }
}

module.exports = { translate };
