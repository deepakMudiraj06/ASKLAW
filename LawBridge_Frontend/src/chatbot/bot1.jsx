import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mic,
  Send,
  Sun,
  Moon,
  Copy,
  Check,
} from "lucide-react";

/* =========================
   Animation
========================= */
const messageAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

/* =========================
   Skeleton Loader
========================= */
const BotSkeleton = () => (
  <div className="max-w-[85%] sm:max-w-[70%] rounded-2xl px-5 py-4 bg-white/10 border border-white/20 space-y-3 animate-pulse">
    <div className="h-4 w-2/3 rounded bg-white/20" />
    <div className="h-4 w-3/4 rounded bg-white/20" />
    <div className="h-4 w-full rounded bg-white/20" />
    <div className="h-4 w-5/6 rounded bg-white/20" />
    <div className="h-4 w-full rounded bg-white/20 mt-4" />
  </div>
);

export default function Bot1() {
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      content:
        "I assist with Indian law only — IPC, CrPC, Constitution, and Indian Acts.",
    },
  ]);

  const [input, setInput] = useState("");

  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  /* =========================
     Auto Scroll
========================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  /* =========================
     Auto Grow Textarea
========================= */
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      Math.min(textareaRef.current.scrollHeight, 160) + "px";
  }, [input]);

  /* =========================
     Send Message
========================= */
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input.trim();

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", content: userText },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/bot1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          content: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          role: "bot",
          content: "⚠️ Unable to connect to server.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  /* =========================
     Enter Key
========================= */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* =========================
     FORMAT BOT CONTENT FOR COPY
========================= */
  const formatForCopy = (content) => {
    if (typeof content === "string") return content;

    let text = `${content.title}\n\n`;

    content.primaryOffences?.forEach((o) => {
      text += `Crime: ${o.crime}\n`;
      text += `Act: ${o.act}\n`;
      text += `Definition: ${o.definition}\n`;

      o.sections.forEach((s) => {
        text += `• ${s.section} – ${s.heading}\n`;
      });

      text += `Punishment: ${o.punishment.minimum} to ${o.punishment.maximum}\n\n`;
    });

    if (content.combinedAnalysis?.applicable) {
      text += `Combined Analysis:\n${content.combinedAnalysis.description}\n\n`;
    }

    text += `Simple Explanation:\n${content.simpleExplanation}\n\n`;

    content.references?.forEach((r) => {
      text += `Reference: ${r.label} - ${r.url}\n`;
    });

    return text;
  };

  /* =========================
     COPY HANDLER
========================= */
  const handleCopy = async (msg) => {
    const text = formatForCopy(msg.content);
    await navigator.clipboard.writeText(text);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  /* =========================
     BOT CONTENT RENDERER
========================= */
  const renderBotContent = (content) => {
    if (typeof content === "string") return <p>{content}</p>;

    return (
      <div className="space-y-4">
        <h2 className="text-base font-semibold">{content.title}</h2>

        {content.primaryOffences?.map((offence, i) => (
          <div key={i} className="space-y-2">
            <p className="font-medium">{offence.crime}</p>
            <p className="opacity-80">{offence.definition}</p>

            <div className="flex flex-wrap gap-2">
              {offence.sections.map((s, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30"
                >
                  {s.section}
                </span>
              ))}
            </div>

            <p className="text-sm opacity-80">
              Punishment: {offence.punishment.minimum} –{" "}
              {offence.punishment.maximum}
            </p>
          </div>
        ))}

        <div>
          <p className="font-medium">Simple Explanation</p>
          <p>{content.simpleExplanation}</p>
        </div>
      </div>
    );
  };

  /* =========================
     THEME
========================= */
  const pageBg = isDark ? "bg-black text-white" : "bg-gray-100 text-black";
  const headerBg = isDark ? "bg-[#111111]" : "bg-white";
  const chatBg = isDark ? "bg-[#0d0d0d]" : "bg-gray-100";
  const inputBg = isDark ? "bg-white/5" : "bg-black/5";

  return (
    <div className={`min-h-screen flex flex-col ${pageBg}`}>
      {/* HEADER */}
      <div className={`fixed top-0 inset-x-0 z-50 border-b ${headerBg}`}>
        <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between">
          <button onClick={() => navigate("/")}>
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* CHAT */}
      <div className={`flex-1 overflow-y-auto pt-[64px] px-3 pb-[140px] ${chatBg}`}>
        <div className="max-w-3xl mx-auto space-y-5">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                variants={messageAnim}
                initial="hidden"
                animate="visible"
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`relative px-5 py-3 rounded-2xl text-sm max-w-[85%] sm:max-w-[70%]
                    ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white rounded-br-none"
                        : "bg-white/10 border border-white/20 rounded-bl-none"
                    }`}
                >
                  {msg.role === "bot" && (
                    <button
                      onClick={() => handleCopy(msg)}
                      className="absolute top-2 right-2 opacity-60 hover:opacity-100"
                    >
                      {copiedId === msg.id ? (
                        <Check size={16} className="text-green-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  )}

                  {msg.role === "bot"
                    ? renderBotContent(msg.content)
                    : msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && <BotSkeleton />}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* INPUT */}
      <div className={`fixed bottom-0 inset-x-0 border-t ${headerBg}`}>
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className={`flex gap-3 items-end rounded-2xl px-4 py-3 ${inputBg}`}>
            <Mic size={18} className="opacity-60" />
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about IPC sections or crimes…"
              className="flex-1 bg-transparent resize-none outline-none text-sm"
            />
            <button onClick={sendMessage}>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
