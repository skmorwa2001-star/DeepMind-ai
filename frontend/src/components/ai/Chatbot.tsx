
import { useState } from "react";
import { Bot, Send, User } from "lucide-react";

import { sendChatMessage } from "../../services/api";

interface ChatbotProps {
  datasetId: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Chatbot = ({ datasetId }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async () => {
    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    const userMessage: Message = {
      role: "user",
      content: userQuestion,
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const response = await sendChatMessage(
        datasetId,
        userQuestion
      );

      const aiMessage: Message = {
        role: "assistant",
        content: response.answer,
      };

      setMessages((previous) => [...previous, aiMessage]);
    } catch (err) {
      console.error("Chatbot error:", err);
      setError("Unable to get an answer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <Bot className="text-blue-600" size={26} />

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            AI Data Chatbot
          </h2>
          <p className="text-sm text-slate-500">
            Ask questions about your uploaded dataset.
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="mb-5 max-h-96 min-h-40 space-y-4 overflow-y-auto rounded-lg bg-slate-50 p-4">

        {messages.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-400">
            Start by asking a question about your dataset.
          </p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                <Bot size={18} className="text-blue-600" />
              </div>
            )}

            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 shadow-sm"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200">
                <User size={18} className="text-slate-700" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Bot size={20} className="text-blue-600" />
            AI is thinking...
          </div>
        )}

      </div>

      {/* Error */}
      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Input */}
      <div className="flex gap-3">

        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleSendMessage();
            }
          }}
          placeholder="Ask something about your dataset..."
          disabled={loading}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        />

        <button
          onClick={handleSendMessage}
          disabled={!question.trim() || loading}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={18} />
          Send
        </button>

      </div>

    </div>
  );
};

export default Chatbot;
