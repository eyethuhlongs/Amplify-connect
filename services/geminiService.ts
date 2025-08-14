
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set. Please ensure it is available.");
}

// Initialize the Gemini AI model. We check for API_KEY presence before this line.
const ai = new GoogleGenAI({ apiKey: API_KEY! });

/**
 * Generates career insights for an artist based on a given prompt.
 * @param {string} prompt The artist's query for advice.
 * @returns {Promise<string>} A promise that resolves to the AI-generated insight as a string.
 */
export const getCareerInsights = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return "Error: API key is not configured. Please contact support.";
  }
  
  const systemInstruction = `You are 'AmplifyAI', a seasoned music industry expert and A&R scout specializing in helping emerging artists. Your goal is to provide actionable, creative, and modern advice to help them grow their careers. Provide specific strategies, tips for networking, and ideas for promotion. Format your response using markdown with clear headings (e.g., ## My Heading), lists (e.g., * list item), and bold text (e.g., **important**). Be encouraging and professional.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating insights from Gemini API:", error);
    return "Sorry, I couldn't generate insights at the moment. The model may be unavailable or there was a network issue. Please try again later.";
  }
};
