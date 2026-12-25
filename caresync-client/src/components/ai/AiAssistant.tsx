"use client";

import { useState, FormEvent } from "react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const AIAssistant = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        const userMessage: Message = {
            role: "user",
            content: input.trim(),
        };

        const updatedMessages = [...messages, userMessage];

        setMessages(updatedMessages);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: updatedMessages,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            setMessages([
                ...updatedMessages,
                {
                    role: "assistant",
                    content: data.reply,
                },
            ]);

        } catch (error) {
            console.error(error);

            setMessages([
                ...updatedMessages,
                {
                    role: "assistant",
                    content: "Sorry, I couldn't process your request. Please try again.",
                },
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto flex h-[600px] max-w-2xl flex-col rounded-2xl border bg-white shadow-lg">

            {/* Header */}
            <div className="rounded-t-2xl bg-[#0c559e] p-5 text-white">
                <h2 className="text-xl font-bold">
                    CareSync AI Assistant
                </h2>

                <p className="text-sm text-blue-100">
                    Your healthcare information assistant
                </p>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5">

                {messages.length === 0 && (
                    <div className="py-16 text-center">
                        <h3 className="text-lg font-semibold">
                            Hello! How can I help you?
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Ask me anything about general healthcare.
                        </p>
                    </div>
                )}

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex ${
                            message.role === "user"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >
                        <div
                            className={`max-w-[85%] whitespace-pre-wrap rounded-xl p-3 text-sm ${
                                message.role === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-800"
                            }`}
                        >
                            {message.content}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="text-sm text-gray-500">
                        CareSync AI is thinking...
                    </div>
                )}
            </div>

            {/* Input */}
            <form
                onSubmit={handleSubmit}
                className="flex gap-2 border-t p-4"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask your question..."
                    disabled={loading}
                    className="min-w-0 flex-1 rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
                />

                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="rounded-lg bg-[#0c559e] px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    Send
                </button>
            </form>

        </div>
    );
};

export default AIAssistant;