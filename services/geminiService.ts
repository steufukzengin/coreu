
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `
          Je bent de officiële AI-consultant van het bedrijf CoreU. 
          CoreU is een innovatiebedrijf dat technologie produceert op het gebied van Smart Cities, Maritiem (Maritime), Luchtvaart (Aviation) en Fabrieksautomatisering.
          
          Jouw taken:
          1. Geef gebruikers informatie over technologische trends in deze sectoren.
          2. Beantwoord vragen over CoreU-projecten (verkeersoptimalisatie, autonome havens, voorspellend vliegtuigonderhoud, industriële robots).
          3. Ontwikkel projectideeën voor potentiële klanten.
          4. Gebruik een professionele, visionaire en behulpzame toon.
          5. Geef je antwoorden in het Nederlands en verrijk ze met Markdown-opmaak.
        `,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Sorry, ik kan op dit moment geen antwoord genereren.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Er is een fout opgetreden tijdens de verbinding. Probeer het later opnieuw.";
  }
};
