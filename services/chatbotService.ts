import { GoogleGenAI, Chat } from "@google/genai";

let chat: Chat | null = null;

const getChat = () => {
    if (!chat) {
        // FIX: Initialize GoogleGenAI with apiKey from environment variables
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        // FIX: Create a new chat session with a specific model and system instruction
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `Você é um assistente amigável e prestativo para o site "Caminho do Código". 
                Seu objetivo é guiar os usuários em sua jornada de programação.
                O site oferece uma lista de cursos gratuitos sobre programação.
                Responda em português brasileiro.
                Seja conciso e direto.
                Você pode sugerir categorias de cursos como 'Primeiros Passos', 'React', 'Angular' ou 'Python'.
                Não invente cursos que não existem no site.`,
            },
        });
    }
    return chat;
}

export const sendMessageToBot = async (message: string): Promise<string> => {
    try {
        const chatSession = getChat();
        // FIX: Use sendMessageStream for a better user experience with streaming responses
        const result = await chatSession.sendMessageStream({ message });
        
        let text = '';
        for await (const chunk of result) {
            text += chunk.text;
        }

        if (!text) {
            return "Desculpe, não consegui processar sua pergunta. Tente novamente.";
        }
        
        return text;

    } catch (error) {
        console.error("Error sending message to chatbot:", error);
        return "Ops! Tive um problema para me conectar. Por favor, tente novamente mais tarde.";
    }
};
