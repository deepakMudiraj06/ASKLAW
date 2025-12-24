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
} from "lucide-react";

/* Message animation */
const messageAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function Bot1() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      content:
        "Hello! I’m your Legal Knowledge Assistant. Ask me about legal sections, acts, or provisions.",
    },
  ]);

  const [input, setInput] = useState("");
  const fileRef = useRef(null);
  const bottomRef = useRef(null);

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* Send message */
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      content: input.trim(),
    };

    const botMsg = {
      id: Date.now() + 1,
      role: "bot",
      content:
        "This is a sample legal explanation. Later, this will be powered by an AI model.",
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  /* Enter key handling */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* Voice input */
  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice input not supported in this browser.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* FIXED HEADER */}
      <div className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#111111]">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="text-white/60 hover:text-white transition"
          >
            <ArrowLeft size={20} />
          </button>

          <h1 className="text-sm sm:text-base ml-[250px] font-semibold text-white">
            Legal Knowledge Assistant
          </h1>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto bg-[#0d0d0d] pt-[64px] px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-6 mt-5">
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
                  className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm leading-relaxed
                  ${
                    msg.role === "user"
                      ? "bg-white text-black rounded-br-none"
                      : "bg-white/10 backdrop-blur-md border border-white/20 rounded-bl-none"
                  }`}
                >
                  {msg.content}

                  {msg.role === "bot" && (
                    <div className="flex gap-3 mt-3 text-white/50">
                      <button className="hover:text-white transition">
                        <ThumbsUp size={16} />
                      </button>
                      <button className="hover:text-white transition">
                        <ThumbsDown size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Auto-scroll anchor */}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* INPUT BAR */}
      <div className="border-t border-white/10 bg-[#111111]">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-end gap-3 bg-white/5 rounded-2xl px-4 py-3">
            {/* Upload */}
            <button
              onClick={() => fileRef.current.click()}
              className="text-white/60 hover:text-white transition"
            >
              <Upload size={18} />
            </button>
            <input
              ref={fileRef}
              type="file"
              hidden
              accept=".pdf,.doc,.docx,.txt"
            />

            {/* Voice */}
            <button
              onClick={startVoice}
              className="text-white/60 hover:text-white transition"
            >
              <Mic size={18} />
            </button>

            {/* Input */}
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Ask about legal sections, acts, judgments…"
              className="
                flex-1
                bg-transparent
                resize-none
                outline-none
                text-sm
                placeholder-white/50
              "
            />

            {/* Send */}
            <button
              onClick={sendMessage}
              className="bg-white text-black rounded-full p-2 hover:scale-105 transition"
            >
              <Send size={16} />
            </button>
          </div>

          <p className="text-xs text-white/40 mt-2 text-right">
            Press Enter to send · Shift + Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}
