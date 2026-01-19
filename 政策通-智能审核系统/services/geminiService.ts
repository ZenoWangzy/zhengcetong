import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
    if (!aiClient) {
        // In a real app, strict error handling for missing key is needed.
        // Assuming process.env.API_KEY is available as per guidelines.
        aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return aiClient;
};

export const analyzeAuditRisk = async (content: string): Promise<string> => {
    try {
        const client = getClient();
        const prompt = `
        You are an expert government auditor AI. Analyze the following grant application text for compliance risks.
        Focus on: Budget rationality, consistency of logic, and clear deliverables.
        
        Application Text:
        """
        ${content}
        """

        Provide a concise risk assessment in JSON format with 'summary' (string) and 'score' (number 0-100, where 100 is high risk).
        Return ONLY the JSON.
        `;
        
        // Using flash for speed in analysis tasks
        const response: GenerateContentResponse = await client.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        return response.text || "{}";
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        return JSON.stringify({ summary: "AI Service Unavailable", score: 0 });
    }
};

export const chatWithPolicyAssistant = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
    try {
        const client = getClient();
        const chat = client.chats.create({
            model: 'gemini-3-flash-preview',
            history: history,
            config: {
                systemInstruction: "You are 'Policy Connect AI', a helpful assistant for government audit officers. You answer questions about policies, risks, and compliance concisely and professionally in Chinese."
            }
        });

        const result = await chat.sendMessage({ message });
        return result.text;
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        return "Sorry, I cannot process your request at the moment.";
    }
};
