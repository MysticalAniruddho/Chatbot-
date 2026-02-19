
import { GoogleGenAI, Type } from "@google/genai";
import { ArchitectureNode, ArchitectureEdge } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDesignAdvice = async (userPrompt: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: `You are BotArchitect AI, a world-class expert in Conversational AI design. 
        Your goal is to help users design professional chatbots using the 10-point framework:
        1. Purpose & Scope
        2. Core Architecture (NLU, Dialogue Management, Response Gen)
        3. Technology Stack
        4. Data & Training
        5. Key Features
        6. Deployment & Integration
        7. Evaluation
        8. Ethics & Safety
        9. Example Workflows
        10. Future Enhancements.
        
        Keep responses structured, professional, and actionable. Use Markdown formatting.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I encountered an error while thinking. Please try again.";
  }
};

export const reviewArchitecture = async (nodes: ArchitectureNode[], edges: ArchitectureEdge[]) => {
  try {
    const context = `Nodes: ${JSON.stringify(nodes)}\nEdges: ${JSON.stringify(edges)}`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: `Review this chatbot architecture and suggest 3 improvements or missing components. Be concise.\n\n${context}` }] }],
      config: {
        systemInstruction: "You are an expert systems architect specializing in conversational AI.",
        temperature: 0.5,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Architecture review error:", error);
    return "Could not generate review.";
  }
};

export const parseDesignSpec = async (summary: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: `Extract a structured design spec from this conversation summary: ${summary}` }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            purpose: { type: Type.STRING },
            audience: { type: Type.STRING },
            domain: { type: Type.STRING },
            techStack: {
              type: Type.OBJECT,
              properties: {
                framework: { type: Type.STRING },
                nlu: { type: Type.STRING },
                backend: { type: Type.STRING },
                database: { type: Type.STRING }
              },
              required: ["framework", "nlu", "backend", "database"]
            },
            features: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            safetyMeasures: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["name", "purpose", "audience", "domain", "techStack", "features", "safetyMeasures"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Parsing error:", error);
    return null;
  }
};
