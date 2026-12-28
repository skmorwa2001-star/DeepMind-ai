
import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  MessageSquare,
  Loader2,
} from "lucide-react";

import { sendChatMessage } from "../../services/api";

interface ChatbotProps {
  datasetId: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "Which student has the highest marks?",
  "What is the average of numerical columns?",
  "Are there any missing values?",
  "How many rows and columns are present?",
];

const Chatbot = ({ datasetId }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSendMessage = async (customQuestion?: string) => {
    const userQuestion = (customQuestion ?? question).trim();

    if (!userQuestion || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: userQuestion },
    ]);

    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const response = await sendChatMessage(
        datasetId,
        userQuestion
      );

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: response.answer },
      ]);
    } catch (err) {
      console.error("Chatbot error:", err);
      setError("Unable to get an answer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError("");
    setQuestion("");
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
            <Bot size={25} className="text-indigo-600" />
          </div>

          <div className="min-w-0">
            <h2 className="font-bold text-slate-900">
              DataMind AI Assistant
            </h2>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-500">
                Ready to analyze your data
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          disabled={messages.length === 0 || loading}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 size={16} />
          Clear Chat
        </button>
      </div>

      {/* Conversation */}
      <div className="min-h-[380px] max-h-[550px] space-y-5 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">

        {messages.length === 0 && (
          <div className="flex min-h-[340px] flex-col items-center justify-center text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
              <Sparkles size={30} className="text-indigo-600" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              How can I help you?
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              Ask questions about your uploaded dataset.
              I'll help you understand your data and discover useful findings.
            </p>

            <div className="mt-7 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
              {suggestedQuestions.map((item) => (
                <button
                  key={item}
                  onClick={() => handleSendMessage(item)}
                  disabled={loading}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 disabled:opacity-50"
                >
                  <MessageSquare
                    size={17}
                    className="shrink-0 text-indigo-500"
                  />
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex min-w-0 gap-3 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
                <Bot size={19} className="text-indigo-600" />
              </div>
            )}

            <div
              className={`max-w-[85%] break-words whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                message.role === "user"
                  ? "rounded-br-md bg-indigo-600 text-white"
                  : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200">
                <User size={19} className="text-slate-700" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
              <Bot size={19} className="text-indigo-600" />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
              <Loader2 size={16} className="animate-spin" />
              AI is analyzing your question...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Input */}
      <div className="w-full border-t border-slate-100 bg-white p-4 sm:p-5">

        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">

          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Ask anything about your dataset..."
            disabled={loading}
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!question.trim() || loading}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            <Send size={19} />
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-slate-400">
          DataMind AI can make mistakes. Verify important findings against your data.
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
