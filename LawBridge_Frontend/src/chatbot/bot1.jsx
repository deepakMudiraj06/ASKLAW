import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mic,
  Upload,
  Send,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

/* =========================
   CONSTANTS
========================= */
const THEME_KEY = "chat_theme";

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
const BotSkeleton = ({ isDark }) => (
  <div
    className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-5 py-4 space-y-3 animate-pulse
    ${
      isDark
        ? "bg-white/10 border border-white/20"
        : "bg-black/5 border border-black/10"
    }`}
  >
    <div className="h-4 w-2/3 bg-current opacity-20 rounded" />
    <div className="h-4 w-3/4 bg-current opacity-20 rounded" />
    <div className="h-4 w-full bg-current opacity-20 rounded" />
  </div>
);

/* =========================
   Title Generator
========================= */
const generateChatTitle = (text, max = 32) => {
  const clean = text.replace(/\n/g, " ").trim();
  return clean.length > max ? clean.slice(0, max) + "…" : clean;
};

export default function Bot1() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const fileRef = useRef(null);

  /* =========================
     THEME (SESSION)
========================= */
  const [isDark, setIsDark] = useState(() => {
    const stored = sessionStorage.getItem(THEME_KEY);
    return stored ? stored === "dark" : true;
  });

  useEffect(() => {
    sessionStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  /* =========================
     SIDEBAR
========================= */
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* =========================
     CHAT SYSTEM
========================= */
  const [chats, setChats] = useState(() => [
    {
      id: Date.now(),
      title: "New Chat",
      messages: [
        {
          id: 1,
          role: "bot",
          content:
            "I assist with Indian law only — IPC, CrPC, Constitution, and Indian Acts.",
        },
      ],
    },
  ]);

  const [activeChatId, setActiveChatId] = useState(chats[0].id);
  const activeChat = chats.find((c) => c.id === activeChatId);
  const messages = activeChat.messages;

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* =========================
     AUTO SCROLL
========================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  /* =========================
     AUTO GROW TEXTAREA
========================= */
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      Math.min(textareaRef.current.scrollHeight, 160) + "px";
  }, [input]);

  /* =========================
     NEW CHAT
========================= */
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [
        {
          id: Date.now() + 1,
          role: "bot",
          content:
            "I assist with Indian law only — IPC, CrPC, Constitution, and Indian Acts.",
        },
      ],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setIsSidebarOpen(false);
  };

  /* =========================
     SEND MESSAGE (API)
========================= */
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput("");
    setIsLoading(true);

    setChats((prev) => {
      const current = prev.find((c) => c.id === activeChatId);
      const isFirstUser =
        current.title === "New Chat" &&
        current.messages.every((m) => m.role !== "user");

      const updated = {
        ...current,
        title: isFirstUser
          ? generateChatTitle(userText)
          : current.title,
        messages: [
          ...current.messages,
          { id: Date.now(), role: "user", content: userText },
        ],
      };

      return [updated, ...prev.filter((c) => c.id !== activeChatId)];
    });

    try {
      const res = await fetch("http://localhost:5000/bot1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();

      setChats((prev) => {
        const current = prev.find((c) => c.id === activeChatId);
        const updated = {
          ...current,
          messages: [
            ...current.messages,
            { id: Date.now() + 1, role: "bot", content: data.reply },
          ],
        };
        return [updated, ...prev.filter((c) => c.id !== activeChatId)];
      });
    } catch {
      setChats((prev) => {
        const current = prev.find((c) => c.id === activeChatId);
        const updated = {
          ...current,
          messages: [
            ...current.messages,
            {
              id: Date.now() + 2,
              role: "bot",
              content: "⚠️ Unable to connect to server.",
            },
          ],
        };
        return [updated, ...prev.filter((c) => c.id !== activeChatId)];
      });
    } finally {
      setIsLoading(false);
    }
  };

  /* =========================
     ENTER KEY HANDLER
========================= */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* =========================
     THEME CLASSES
========================= */
  const pageBg = isDark ? "bg-black text-white" : "bg-gray-100 text-black";
  const headerBg = isDark ? "bg-[#111]" : "bg-white";
  const chatBg = isDark ? "bg-[#0d0d0d]" : "bg-gray-100";
  const inputBg = isDark ? "bg-white/5" : "bg-black/5";

  return (
    <div className={`min-h-screen ${pageBg}`}>
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed left-0 top-0 h-screen w-[300px] z-50 transition-transform
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        ${
          isDark
            ? "bg-[#0d0d0d]/95 border-r border-white/10"
            : "bg-white border-r border-black/10"
        }`}
      >
        <div className="px-4 py-3 border-b flex justify-between">
          <span className="font-semibold text-sm">Conversations</span>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={createNewChat}
            className="w-full bg-blue-600 text-white rounded-2xl py-2.5"
          >
            + New Chat
          </button>
        </div>

        <div className="px-2 space-y-1 overflow-y-auto">
          {chats.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveChatId(c.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm
              ${
                c.id === activeChatId
                  ? isDark
                    ? "bg-white/10"
                    : "bg-black/5"
                  : "hover:bg-black/5"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div className="md:ml-[300px]">
        {/* HEADER */}
        <div
          className={`fixed top-0 left-0 right-0 md:left-[300px] z-30 border-b ${headerBg}`}
        >
          <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between">
            <div className="flex items-center gap-3">
              <button className="md:hidden" onClick={() => setIsSidebarOpen(true)}>
                <Menu size={20} />
              </button>
              <button onClick={() => navigate("/")}>
                <ArrowLeft size={20} />
              </button>
            </div>
            <button onClick={() => setIsDark(!isDark)}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        {/* CHAT */}
        <div className={`pt-[64px] pb-[140px] ${chatBg} min-h-screen`}>
          <div className="max-w-3xl mx-auto px-3 space-y-5">
            <AnimatePresence>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  variants={messageAnim}
                  initial="hidden"
                  animate="visible"
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-5 py-3 rounded-2xl text-sm max-w-[85%]
                    ${
                      m.role === "user"
                        ? "bg-blue-500 text-white"
                        : isDark
                        ? "bg-white/10"
                        : "bg-white shadow-sm"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && <BotSkeleton isDark={isDark} />}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* INPUT */}
        <div
          className={`fixed bottom-0 left-0 right-0 md:left-[300px] z-30 border-t ${headerBg}`}
        >
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${inputBg}`}
            >
              {/* MIC */}
              <button className="opacity-60 hover:opacity-100 flex-shrink-0">
                <Mic size={18} />
              </button>

              {/* UPLOAD */}
              <button
                onClick={() => fileRef.current.click()}
                className="opacity-60 hover:opacity-100 flex-shrink-0"
              >
                <Upload size={18} />
              </button>
              <input ref={fileRef} type="file" hidden />

              {/* TEXT */}
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask something…"
                className="flex-1 min-w-0 bg-transparent resize-none outline-none text-sm"
              />

              {/* SEND */}
              <button onClick={sendMessage} className="flex-shrink-0">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
