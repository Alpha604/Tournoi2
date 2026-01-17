
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askTournamentBot = async (query: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tu es l'assistant IA du "Tournament Hub Pro". 
      Voici le contexte des tournois actuels: ${context}. 
      Réponds à la question de l'utilisateur de manière concise et dynamique. 
      Utilise un ton professionnel mais enthousiaste (e-sport).
      
      Utilisateur: ${query}`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 250
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Je rencontre une petite difficulté technique, mais je suis toujours là pour vous aider !";
  }
};
