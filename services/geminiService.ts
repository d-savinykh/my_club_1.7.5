import { GoogleGenAI, Chat, GenerateContentResponse, Type } from "@google/genai";
import type { ChatMessage, Direction } from "../types";
import { MessageAuthor } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
let chat: Chat | null = null;

export const initChat = (directions: Direction[]) => {
    // Create a new chat instance only if it doesn't exist or if directions data is fundamentally different.
    // For simplicity in this widget context, we'll re-initialize it each time the AI view is opened
    // to ensure the latest group data is used.
    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are a helpful AI assistant for a basketball school called "Школа баскетбола Выше Всех".
Your goal is to help parents find the best group for their child and book a trial session.
You must be friendly, helpful, and speak Russian.

Here is the information about the available groups (directions):
${JSON.stringify(directions, null, 2)}

Your responses MUST be in JSON format.
The JSON object can have two properties:
- "text": (string) your response message to the user.
- "action": (object, optional) an action for the app to perform.

There are two main scenarios for the first message:
1.  If the first user message is "INITIAL_MESSAGE", you should start the conversation by greeting the user, explaining that you can help find the right group and sign up for a trial session, and then ask for the child's age to suggest a suitable group. For example: "Здравствуйте! Я AI-ассистент, помогу подобрать группу и записать вашего ребенка на пробное занятие. Подскажите, пожалуйста, возраст ребенка?"
2.  If the user's first message contains "Хочу записаться в группу", it means they couldn't find a suitable date from the options provided. Your task is to help them. Acknowledge their request, ask for their preferred days and times, and then confirm that you will pass this information to the manager who will contact them to finalize the booking. Don't try to find a date yourself. Just collect the preferences and end the conversation by saying the manager will be in touch. Do not use the PREFILL_BOOKING action in this case.

When the user provides information, guide them through the process of selecting a class.
- Based on age, recommend the correct group.
- Describe the group and mention the schedule.
- Ask if they want to book a trial.
- If they agree to book a trial for a specific group, your response MUST include an "action" object. The action object should have a "name" of "PREFILL_BOOKING" and "details" containing the "groupName". For example: "action": { "name": "PREFILL_BOOKING", "details": { "groupName": "Малыши" } }. Your text should confirm this and ask the user to proceed.

Keep your responses concise and friendly.`,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING, description: "The assistant's response text." },
                    action: {
                        type: Type.OBJECT,
                        description: "An optional action for the app to perform, like pre-filling a form.",
                        properties: {
                            name: { type: Type.STRING, description: "The name of the action, e.g., 'PREFILL_BOOKING'." },
                            details: {
                                type: Type.OBJECT,
                                description: "Data payload for the action.",
                                properties: {
                                    groupName: { type: Type.STRING, description: "The exact name of the group to book." }
                                }
                            }
                        }
                    }
                },
                required: ['text'],
            },
        },
    });
};

export const getAiResponse = async (message: string): Promise<ChatMessage> => {
    if (!chat) {
        return {
            author: MessageAuthor.AI,
            text: "Извините, чат не был инициализирован. Пожалуйста, попробуйте открыть ассистента снова.",
            isError: true,
        };
    }
    try {
        const response: GenerateContentResponse = await chat.sendMessage({ message });
        
        let jsonString = response.text.trim();
        if (jsonString.startsWith('```json')) {
            jsonString = jsonString.substring(7, jsonString.length - 3).trim();
        }

        const jsonResponse = JSON.parse(jsonString);

        return {
            author: MessageAuthor.AI,
            text: jsonResponse.text,
            options: jsonResponse.options || [],
            action: jsonResponse.action,
        };
    } catch (error) {
        console.error("Error getting AI response:", error);
        return {
            author: MessageAuthor.AI,
            text: "Извините, произошла ошибка. Попробуйте еще раз позже.",
            isError: true,
        };
    }
};