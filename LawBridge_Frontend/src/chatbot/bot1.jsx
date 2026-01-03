import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mic,
  Upload,
  Send,
  ThumbsUp,
  ThumbsDown,
  Sun,
  Moon,
} from "lucide-react";

/* Message animation */
const messageAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function Bot1() {
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      content:
        "I assist with Indian law only — IPC, CrPC, Constitution, and Indian Acts. Ask about any legal section or provision.",
      feedback: null,
    },
  ]);
  const [input, setInput] = useState("");

  const fileRef = useRef(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* Auto-growing textarea */
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      Math.min(textareaRef.current.scrollHeight, 160) + "px";
  }, [input]);

  /* Send message */
  const sendMessage = async () => {
  if (!input.trim()) return;

  const userText = input.trim();

  const userMsg = {
    id: Date.now(),
    role: "user",
    content: userText,
  };

  // optimistic UI update
  setMessages((prev) => [...prev, userMsg]);
  setInput("");

  try {
    const res = await fetch("http://localhost:5000/bot1", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userText,
      }),
    });

    if (!res.ok) {
      throw new Error("Backend error");
    }

    const data = await res.json();

    const botMsg = {
      id: Date.now() + 1,
      role: "bot",
      content: data.reply || "No response received.",
      feedback: null,
    };

    setMessages((prev) => [...prev, botMsg]);
  } catch (err) {
    const errorMsg = {
      id: Date.now() + 2,
      role: "bot",
      content:
        "⚠️ Unable to connect to server. Please try again later.",
      feedback: null,
    };

    setMessages((prev) => [...prev, errorMsg]);
  }
};


  /* Feedback */
  const handleFeedback = (id, type) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, feedback: msg.feedback === type ? null : type }
          : msg
      )
    );
  };

  /* Enter key */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* Voice input */
  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice input not supported.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };
  };

  /* Theme */
  const pageBg = isDark ? "bg-black text-white" : "bg-gray-100 text-black";
  const headerBg = isDark ? "bg-[#111111]" : "bg-white";
  const chatBg = isDark ? "bg-[#0d0d0d]" : "bg-gray-100";
  const inputBg = isDark ? "bg-white/5" : "bg-black/5";
  const borderColor = isDark ? "border-white/10" : "border-black/10";

  return (
    <div className={`min-h-screen flex flex-col ${pageBg}`}>
      {/* HEADER */}
      <div className={`fixed top-0 inset-x-0 z-50 border-b ${borderColor} ${headerBg}`}>
        <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <button onClick={() => navigate("/")} className="opacity-60 hover:opacity-100">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-sm sm:text-base font-semibold">
              Indian Legal Knowledge Assistant
            </h1>
          </div>

          <button onClick={() => setIsDark(!isDark)} className="opacity-60 hover:opacity-100">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* CHAT */}
      <div className={`flex-1 overflow-y-auto pt-[64px] px-4 pb-[150px] ${chatBg}`}>
        <div className="max-w-3xl mx-auto space-y-6 mt-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                variants={messageAnim}
                initial="hidden"
                animate="visible"
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm leading-relaxed
                    ${
                      msg.role === "user"
                        ? isDark
                          ? "bg-white text-black rounded-br-none"
                          : "bg-black text-white rounded-br-none"
                        : isDark
                        ? "bg-white/10 border border-white/20 rounded-bl-none"
                        : "bg-black/10 border border-black/20 rounded-bl-none"
                    }`}
                >
                  {msg.content}

                  {msg.role === "bot" && (
                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => handleFeedback(msg.id, "like")}
                        className={`${
                          msg.feedback === "like"
                            ? "text-green-400"
                            : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <ThumbsUp size={16} />
                      </button>

                      <button
                        onClick={() => handleFeedback(msg.id, "dislike")}
                        className={`${
                          msg.feedback === "dislike"
                            ? "text-red-400"
                            : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <ThumbsDown size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>
      </div>

      {/* INPUT */}
      <div className={`fixed bottom-0 inset-x-0 z-50 border-t ${borderColor} ${headerBg}`}>
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className={`flex gap-3 items-end rounded-2xl px-4 py-3 ${inputBg}`}>
            <button onClick={() => fileRef.current.click()} className="opacity-60 hover:opacity-100">
              <Upload size={18} />
            </button>
            <input ref={fileRef} type="file" hidden />

            <button onClick={startVoice} className="opacity-60 hover:opacity-100">
              <Mic size={18} />
            </button>

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about IPC sections, Indian Acts, or constitutional provisions…"
              className="flex-1 bg-transparent resize-none outline-none text-sm max-h-[160px]"
            />

            <button
              onClick={sendMessage}
              className={`rounded-full p-2 ${
                isDark ? "bg-white text-black" : "bg-black text-white"
              }`}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
