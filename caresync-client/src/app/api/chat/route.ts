import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export async function POST(request: NextRequest){
    try{
        const { messages } = await request.json();

        if (!Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json(
                { error: "Messages are required" },
                { status: 400 }
            );
        }
        // Keep the conversation history limited
        const recentMessages = messages.slice(-20);
        const conversation = recentMessages.filter((message) =>["user", "assistant"].includes(message.role) &&typeof message.content === "string").map((message) => {const role =message.role === "user" ? "Patient" : "Assistant";return `${role}: ${message.content}`;}).join("\n\n");        
        const interaction = await ai.interactions.create({
            model: "gemini-helium",
            system_instruction: `
                You are CareSync AI, a helpful healthcare information
                assistant.

                Your responsibilities:
                - Answer general health-related questions.
                - Explain medical terminology in simple language.
                - Help users understand healthcare services.
                - Provide general information about medical departments.
                - Be polite, friendly, and professional.

                Important safety rules:
                - Never claim to diagnose diseases.
                - Never replace a qualified medical professional.
                - Do not prescribe medication or treatment.
                - For emergencies, advise users to contact
                  local emergency services immediately.
                - Clearly explain when professional medical
                  evaluation is necessary.
                - Do not invent medical facts.

                Keep answers clear and easy to understand.
            `,
            input: conversation,
            generation_config: {
                max_output_tokens: 800,
            },
        });

        return NextResponse.json({
            reply: interaction.output_text,
        });
    }catch(error){
        console.error("Gemini API Error:", error);

        return NextResponse.json(
            { error: "Failed to generate AI response" },
            { status: 500 }
        );
    }
}



// console.log(interaction.output_text);

