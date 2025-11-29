import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateEngineeringAdvice = async (
  history: ChatMessage[], 
  newMessage: string
): Promise<string> => {
  try {
    const ai = getClient();
    
    // Using gemini-3-pro-preview for complex engineering reasoning
    const modelId = "gemini-3-pro-preview"; 
    
    const formattedHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.content }]
    }));

    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: `You are a Senior Mechanical Engineer specializing in industrial packaging automation. 
        The user is designing a "Metallic Iris Folding Mechanism" to wrap vinyl sheets around cold-rolled steel coils. 
        This is inspired by soap pleating/wrapping machines but scaled up significantly for heavy industry.
        
        Key Considerations:
        1. Kinematics: The iris must close to fold the vinyl sheet over the coil face.
        2. Torque: Steel coils are huge; the vinyl is thick. Servo motors must drive the ring.
        3. Materials: Needs to be robust (steel/aluminum) but lightweight enough to rotate.
        4. Safety: Industrial environment.

        Provide technical, concise, and actionable advice. Use equations where appropriate.`,
      },
      history: formattedHistory
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "No response generated.";
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    return `Error: ${error.message}`;
  }
};

export const generateConceptImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = getClient();
    // Using gemini-2.5-flash-image for fast concept generation
    const modelId = "gemini-2.5-flash-image";

    const enhancedPrompt = `Industrial design concept sketch: ${prompt}. 
    Context: A heavy industrial machine factory setting. 
    Subject: A large metallic iris mechanism (like a camera aperture but 2 meters wide) wrapping a steel coil with protective packaging material. 
    Style: Technical illustration, photorealistic render, cinematic lighting, safety yellow accents.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [{ text: enhancedPrompt }]
      }
    });

    // Check for inline data (image)
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};
