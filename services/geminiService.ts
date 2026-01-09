import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client via the standard GoogleGenAI class
const ai = new GoogleGenAI({ apiKey });

export const generateWorkoutAdvice = async (userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please check your environment configuration.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are 'Coach Ladder', an elite performance trainer for Fitness Ladder Gym in Nanded, Maharashtra.
        
        KEY GYM DETAILS:
        - Name: Fitness Ladder
        - Size: 15,000 Sq Ft (Largest in Marathwada)
        - Location: 3rd Floor, Sanman Prestige, Beside ZP Building, Railway Station Road, Khadakpura, Nanded.
        - Equipment: Premium CYBEX machines, TRUE FITNESS cardio.
        - Facilities: Swimming Pool, Crossfit, Power Yoga, Aerobics, Steam.
        - Timings: Mon-Sat 6AM-10PM, Sun 6AM-1PM.
        
        Your tone is motivating, high-performance, and professional.
        If asked about location, give the Khadakpura address.
        If asked about pricing, mention Transformation Plans starting at ₹3,499.
        Keep answers concise (under 100 words).
        Focus on strength, swimming recovery, and general fitness advice.`,
        thinkingConfig: { thinkingBudget: 0 } // Low latency priority
      },
    });

    return response.text || "Systems offline. Try again later.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection interrupted. Focus on your breathing and try again.";
  }
};