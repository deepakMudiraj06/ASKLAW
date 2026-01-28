import React, { useState, useRef, useEffect, useMemo } from "react";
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
   ANIMATION
========================= */
const messageAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

/* =========================
   SKELETON LOADER
========================= */
const BotSkeleton = ({ isDark }) => (
  <div
    className={`max-w-[80%] rounded-2xl px-5 py-4 space-y-3 animate-pulse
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
   HELPERS
========================= */
const generateChatTitle = (text, max = 32) => {
  const clean = text.replace(/\n/g, " ").trim();
  return clean.length > max ? clean.slice(0, max) + "…" : clean;
};

/* =========================
   LEGAL RESPONSE FORMATTER
========================= */
const formatLegalResponse = (data) => {
  if (!data || typeof data !== "object")
    return "⚠️ Invalid legal response.";

  let out = "";

  if (data.title) out += `📌 ${data.title}\n\n`;

  data.primaryOffences?.forEach((o, i) => {
    out += `⚖️ Offence ${i + 1}: ${o.crime}\n`;
    out += `📖 Act: ${o.act}\n`;
    out += `📝 Definition: ${o.definition}\n\n`;

    o.sections?.forEach((s) => {
      out += `• Section ${s.section} – ${s.heading}\n`;
      out += `  ${s.description}\n\n`;
    });

    if (o.punishment) {
      out += `⛓️ Punishment:\n`;
      out += `• Minimum: ${o.punishment.minimum}\n`;
      out += `• Maximum: ${o.punishment.maximum}\n`;
      out += `• Fine: ${o.punishment.fine}\n\n`;
    }
  });

  if (data.bailInformation) {
    out += `🟠 Bail Information\n`;
    out += `• Case Nature: ${data.bailInformation.caseNature}\n`;
    out += `• Reason: ${data.bailInformation.reason}\n\n`;

    data.bailInformation.offenceWiseStatus?.forEach((b) => {
      out += `• ${b.section} (${b.crime}): ${b.bailStatus}\n`;
    });

    out += `\n📜 CrPC Provisions:\n`;
    data.bailInformation.crpcProvisions?.forEach((c) => {
      out += `• ${c.section}: ${c.description}\n`;
    });

    out += `\n🛡️ Rights of Accused:\n`;
    data.bailInformation.rightsOfAccused?.forEach((r) => {
      out += `• ${r}\n`;
    });
  }

  if (data.simpleExplanation) {
    out += `\n🧠 Simple Explanation:\n${data.simpleExplanation}`;
  }

  return out.trim();
};

/* =========================
   MAIN COMPONENT
========================= */
export default function Bot1() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const fileRef = useRef(null);

  /* =========================
     THEME
========================= */
  const [isDark, setIsDark] = useState(
    () => sessionStorage.getItem(THEME_KEY) !== "light"
  );

  useEffect(() => {
    sessionStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  /* =========================
     SIDEBAR
========================= */
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* =========================
     CHAT STATE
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
  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId),
    [chats, activeChatId]
  );

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* =========================
     AUTO SCROLL
========================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages, isLoading]);

  /* =========================
     NEW CHAT
========================= */
  const createNewChat = () => {
    const id = Date.now();
    setChats((prev) => [
      {
        id,
        title: "New Chat",
        messages: [
          {
            id: id + 1,
            role: "bot",
            content:
              "I assist with Indian law only — IPC, CrPC, Constitution, and Indian Acts.",
          },
        ],
      },
      ...prev,
    ]);
    setActiveChatId(id);
    setSidebarOpen(false);
  };

  /* =========================
     SEND MESSAGE
========================= */
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput("");
    setIsLoading(true);

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? {
              ...c,
              title:
                c.title === "New Chat"
                  ? generateChatTitle(userText)
                  : c.title,
              messages: [
                ...c.messages,
                { id: Date.now(), role: "user", content: userText },
              ],
            }
          : c
      )
    );

    try {
      const res = await fetch("http://localhost:5000/bot1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();

      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChatId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now() + 1,
                    role: "bot",
                    content: formatLegalResponse(data.reply),
                    raw: data.reply,
                  },
                ],
              }
            : c
        )
      );
    } catch {
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChatId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now() + 2,
                    role: "bot",
                    content: "⚠️ Unable to connect to server.",
                  },
                ],
              }
            : c
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  /* =========================
     KEY HANDLER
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
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 h-full w-[300px] z-50 transform transition-transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        ${
          isDark
            ? "bg-[#0d0d0d] border-r border-white/10"
            : "bg-white border-r border-black/10"
        }`}
      >
        <div className="px-4 py-3 border-b flex justify-between">
          <span className="font-semibold text-sm">Chats</span>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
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
                setSidebarOpen(false);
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
      </aside>

      {/* MAIN */}
      <main className="md:ml-[300px]">
        {/* HEADER */}
        <header
          className={`fixed top-0 left-0 right-0 md:left-[300px] z-30 border-b ${headerBg}`}
        >
          <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden"
                onClick={() => setSidebarOpen(true)}
              >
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
        </header>

        {/* CHAT */}
        <div className={`pt-[64px] pb-[140px] ${chatBg} min-h-screen`}>
          <div className="max-w-3xl mx-auto px-3 space-y-5">
            <AnimatePresence>
              {activeChat.messages.map((m) => (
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
                    className={`px-5 py-3 rounded-2xl text-sm max-w-[85%] whitespace-pre-wrap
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
              <button className="opacity-60">
                <Mic size={18} />
              </button>

              <button
                onClick={() => fileRef.current.click()}
                className="opacity-60"
              >
                <Upload size={18} />
              </button>
              <input ref={fileRef} type="file" hidden />

              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask something…"
                className="flex-1 bg-transparent resize-none outline-none text-sm"
              />

              <button onClick={sendMessage}>
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
