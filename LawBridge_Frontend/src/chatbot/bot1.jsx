import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Mic,
  Paperclip,
  Send,
  Sun,
  Moon,
  Menu,
  X,
  Scale,
  Copy,
  Check,
  Plus,
} from "lucide-react";

/* =========================
   CONSTANTS
========================= */
const THEME_KEY = "chat_theme";
const BRAND = "AskLaw";
const GREETING =
  "I assist with Indian law only — IPC, CrPC, the Constitution, and Indian Acts.";

const SUGGESTIONS = [
  "What does Section 302 IPC cover?",
  "Explain the bail process in a criminal case",
  "What are my rights if I'm arrested?",
  "Difference between an FIR and a complaint",
];

const LANGUAGES = [
  { code: "auto", label: "Auto", locale: "en-IN" },
  { code: "en", label: "English", locale: "en-IN" },
  { code: "te", label: "Telugu", locale: "te-IN" },
  { code: "hi", label: "Hindi", locale: "hi-IN" },
  { code: "kn", label: "Kannada", locale: "kn-IN" },
  { code: "ta", label: "Tamil", locale: "ta-IN" },
  { code: "mr", label: "Marathi", locale: "mr-IN" },
];

const LANGUAGE_BY_CODE = Object.fromEntries(
  LANGUAGES.map((language) => [language.code, language])
);

const detectLanguage = (text) => {
  if (/[\u0C00-\u0C7F]/.test(text)) return "te";
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn";
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0900-\u097F]/.test(text)) {
    return /आहे|आणि|मला|तुम्ही|च्या/.test(text) ? "mr" : "hi";
  }
  return "en";
};

const languageForText = (selectedLanguage, text) =>
  selectedLanguage === "auto" ? detectLanguage(text) : selectedLanguage;

/* =========================
   ANIMATION VARIANTS
========================= */
const messageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
};

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
};

const heroLetter = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const listStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

/* =========================
   BRAND MARK
========================= */
const BrandMark = ({ size = "md", animated = false, replayKey }) => {
  const reduceMotion = useReducedMotion();
  const dims = size === "lg" ? "w-7 h-7" : "w-4 h-4";
  const text = size === "lg" ? "text-4xl md:text-5xl" : "text-base";

  if (!animated || reduceMotion) {
    return (
      <span className={`inline-flex items-center gap-2 font-serif tracking-tight ${text}`}>
        <Scale className={dims} strokeWidth={1.5} />
        {BRAND}
      </span>
    );
  }

  return (
    <motion.span
      key={replayKey}
      variants={heroContainer}
      initial="hidden"
      animate="visible"
      className={`inline-flex items-center gap-2 font-serif tracking-tight ${text}`}
    >
      <motion.span variants={heroLetter}>
        <Scale className={dims} strokeWidth={1.5} />
      </motion.span>
      {BRAND.split("").map((ch, i) => (
        <motion.span key={i} variants={heroLetter} className="inline-block">
          {ch}
        </motion.span>
      ))}
    </motion.span>
  );
};

/* =========================
   THINKING INDICATOR
========================= */
const ThinkingIndicator = ({ isDark }) => (
  <div
    className={`inline-flex items-center gap-3 rounded-2xl px-5 py-4 border
    ${isDark ? "bg-white/[0.04] border-white/10" : "bg-black/[0.02] border-black/10"}`}
  >
    <span className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-white/70" : "bg-black/70"}`}
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
    <span className="text-xs tracking-wide opacity-60 font-mono">reviewing provisions…</span>
  </div>
);

/* =========================
   DIVIDER
========================= */
const HairlineDivider = ({ isDark, className = "" }) => (
  <div className={`h-px w-full ${isDark ? "bg-white/10" : "bg-black/10"} ${className}`} />
);

/* =========================
   STRUCTURED LEGAL RESPONSE
========================= */
const isValidLegalData = (d) => d && typeof d === "object";

const Eyebrow = ({ children, isDark }) => (
  <p className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-1.5 ${isDark ? "text-white/45" : "text-black/45"}`}>
    {children}
  </p>
);

const LegalResponse = ({ data, isDark }) => {
  if (!isValidLegalData(data)) return null;

  const {
    title,
    primaryOffences = [],
    bailInformation,
    simpleExplanation,
  } = data;

  const subtleBorder = isDark ? "border-white/10" : "border-black/10";
  const mutedText = isDark ? "text-white/55" : "text-black/55";

  return (
    <div className="space-y-6">
      {title && (
        <h3 className="font-serif text-xl leading-snug">{title}</h3>
      )}

      {primaryOffences.map((o, i) => (
        <div key={i} className={`space-y-3 ${i > 0 ? `pt-5 border-t ${subtleBorder}` : ""}`}>
          <div>
            <Eyebrow isDark={isDark}>Offence {i + 1}</Eyebrow>
            <p className="font-serif text-lg">{o.crime}</p>
            {o.act && <p className={`text-xs font-mono mt-0.5 ${mutedText}`}>{o.act}</p>}
          </div>

          {o.definition && (
            <p className={`text-sm leading-relaxed ${isDark ? "text-white/75" : "text-black/75"}`}>
              {o.definition}
            </p>
          )}

          {o.sections?.length > 0 && (
            <div className="space-y-2.5">
              {o.sections.map((s, si) => (
                <div key={si} className="flex gap-3">
                  <span
                    className={`shrink-0 h-fit font-mono text-[11px] px-2 py-1 rounded-md border ${subtleBorder} ${mutedText}`}
                  >
                    §{s.section}
                  </span>
                  <div className="text-sm">
                    <p className="font-medium">{s.heading}</p>
                    {s.description && (
                      <p className={`mt-0.5 leading-relaxed ${mutedText}`}>{s.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {o.punishment && (
            <div className={`grid grid-cols-3 gap-px rounded-xl overflow-hidden border ${subtleBorder}`}>
              {[
                ["Minimum", o.punishment.minimum],
                ["Maximum", o.punishment.maximum],
                ["Fine", o.punishment.fine],
              ].map(([label, val], vi) => (
                <div key={vi} className={`px-3 py-2.5 ${isDark ? "bg-white/[0.03]" : "bg-black/[0.02]"}`}>
                  <p className={`text-[10px] uppercase tracking-wide ${mutedText}`}>{label}</p>
                  <p className="font-mono text-sm mt-0.5">{val || "—"}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {bailInformation && (
        <div className={`space-y-3 pt-5 border-t ${subtleBorder}`}>
          <Eyebrow isDark={isDark}>Bail Information</Eyebrow>

          {bailInformation.caseNature && (
            <p className="text-sm">
              <span className="font-medium">{bailInformation.caseNature}</span>
              {bailInformation.reason && (
                <span className={mutedText}> — {bailInformation.reason}</span>
              )}
            </p>
          )}

          {bailInformation.offenceWiseStatus?.length > 0 && (
            <div className="space-y-1.5">
              {bailInformation.offenceWiseStatus.map((b, bi) => (
                <div
                  key={bi}
                  className={`flex items-center justify-between text-sm rounded-lg border px-3 py-2 ${subtleBorder}`}
                >
                  <span>
                    <span className="font-mono text-xs mr-2">{b.section}</span>
                    {b.crime}
                  </span>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
                      /non/i.test(b.bailStatus || "") ? "border-dashed" : "border-solid"
                    } ${subtleBorder}`}
                  >
                    {b.bailStatus}
                  </span>
                </div>
              ))}
            </div>
          )}

          {bailInformation.crpcProvisions?.length > 0 && (
            <div className="space-y-1.5 text-sm">
              {bailInformation.crpcProvisions.map((c, ci) => (
                <p key={ci} className={mutedText}>
                  <span className="font-mono text-xs mr-2">{c.section}</span>
                  {c.description}
                </p>
              ))}
            </div>
          )}

          {bailInformation.rightsOfAccused?.length > 0 && (
            <ul className="text-sm space-y-1.5">
              {bailInformation.rightsOfAccused.map((r, ri) => (
                <li key={ri} className="flex gap-2">
                  <span className="opacity-40">—</span>
                  <span className={isDark ? "text-white/75" : "text-black/75"}>{r}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {simpleExplanation && (
        <div className={`pt-5 border-t ${subtleBorder}`}>
          <Eyebrow isDark={isDark}>In Plain Terms</Eyebrow>
          <p className="font-serif italic text-[15px] leading-relaxed">{simpleExplanation}</p>
        </div>
      )}
    </div>
  );
};

/* =========================
   COPY BUTTON
========================= */
const CopyButton = ({ getText, isDark }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(getText());
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
      title="Copy response"
      className={`opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity
      p-1.5 rounded-lg ${isDark ? "hover:bg-white/10" : "hover:bg-black/5"}`}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
    </button>
  );
};

/* =========================
   HELPERS
========================= */
const generateChatTitle = (text, max = 32) => {
  const clean = text.replace(/\n/g, " ").trim();
  return clean.length > max ? clean.slice(0, max) + "…" : clean;
};

const textForCopy = (m) => {
  if (m.raw && isValidLegalData(m.raw)) {
    try {
      return JSON.stringify(m.raw, null, 2);
    } catch {
      return m.content || "";
    }
  }
  return m.content || "";
};

/* =========================
   MAIN COMPONENT
========================= */
export default function Bot1() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const fileRef = useRef(null);
  const recognitionRef = useRef(null);
  const speechRef = useRef(null);
  const mountedRef = useRef(true);
  const voiceSessionRef = useRef({ id: 0, active: false, mode: "idle" });
  const voiceCycleRef = useRef(0);
  const submittedCycleRef = useRef(null);
  const isLoadingRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const voicesRef = useRef([]);
  const reduceMotion = useReducedMotion();

  /* THEME */
  const [isDark, setIsDark] = useState(
    () => sessionStorage.getItem(THEME_KEY) !== "light"
  );
  useEffect(() => {
    sessionStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  /* SIDEBAR */
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* CHAT STATE */
  const makeChat = () => ({
    id: Date.now(),
    title: BRAND,
    messages: [{ id: Date.now() + 1, role: "bot", content: GREETING }],
  });

  const [chats, setChats] = useState(() => [makeChat()]);
  const [activeChatId, setActiveChatId] = useState(chats[0].id);
  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId),
    [chats, activeChatId]
  );

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceMode, setVoiceMode] = useState("idle");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("auto");

  const isFreshChat = activeChat?.messages.length === 1 && activeChat.title === BRAND;

  const speechRecognitionSupported =
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (!window.speechSynthesis) return undefined;
    const updateVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", updateVoices);
    };
  }, []);

  /* AUTOSIZE TEXTAREA */
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }, [input]);

  /* AUTO SCROLL */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }, [activeChat?.messages, isLoading, reduceMotion]);

  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  const stopVoiceSession = () => {
    voiceSessionRef.current = {
      ...voiceSessionRef.current,
      id: voiceSessionRef.current.id + 1,
      active: false,
      mode: "idle",
    };
    submittedCycleRef.current = null;
    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition may already have ended.
    }
    recognitionRef.current = null;
    window.speechSynthesis?.cancel();
    speechRef.current = null;
    isSpeakingRef.current = false;
    setVoiceMode("idle");
    setIsListening(false);
    setIsSpeaking(false);
    setInterimTranscript("");
  };

  const speakAnswer = (text, sessionId, languageCode) => {
    if (!mountedRef.current || !text || !window.speechSynthesis) {
      return false;
    }

    if (typeof SpeechSynthesisUtterance === "undefined") {
      return false;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = voicesRef.current.length
      ? voicesRef.current
      : window.speechSynthesis.getVoices();
    const language = LANGUAGE_BY_CODE[languageCode] || LANGUAGE_BY_CODE.en;
    const languagePrefix = language.locale.split("-")[0].toLowerCase();
    const voice =
      voices.find((candidate) => candidate.lang.toLowerCase() === language.locale.toLowerCase()) ||
      voices.find((candidate) => candidate.lang.toLowerCase().startsWith(`${languagePrefix}-`)) ||
      voices.find((candidate) => candidate.lang.toLowerCase() === languagePrefix);
    if (!voice) return false;
    utterance.lang = language.locale;
    utterance.voice = voice;
    speechRef.current = utterance;
    isSpeakingRef.current = true;
    setIsSpeaking(true);
    window.speechSynthesis.cancel();

    const finishSpeaking = () => {
      if (!mountedRef.current || speechRef.current !== utterance) return;
      speechRef.current = null;
      isSpeakingRef.current = false;
      setIsSpeaking(false);

      if (
        voiceSessionRef.current.active &&
        voiceSessionRef.current.id === sessionId &&
        voiceSessionRef.current.mode === "continuous"
      ) {
        startRecognition("continuous", sessionId);
      }
    };

    utterance.onend = finishSpeaking;
    utterance.onerror = finishSpeaking;
    window.speechSynthesis.speak(utterance);
    return true;
  };

  const handleVoiceTranscript = async (transcript, mode, sessionId) => {
    if (
      !mountedRef.current ||
      !transcript ||
      voiceSessionRef.current.id !== sessionId
    ) {
      return;
    }

    const effectiveLanguage = languageForText(selectedLanguage, transcript);
    const result = await sendMessage(transcript, effectiveLanguage);
    if (!mountedRef.current || voiceSessionRef.current.id !== sessionId) return;

    if (mode === "continuous" && voiceSessionRef.current.active) {
      if (result.ok && result.explanation) {
        if (!speakAnswer(result.explanation, sessionId, effectiveLanguage)) {
          setVoiceError("No compatible spoken voice is available; the answer remains visible.");
          startRecognition("continuous", sessionId);
        }
      } else {
        setVoiceError(
          result.ok
            ? "The assistant returned no plain-language answer to speak."
            : "The assistant could not answer that question."
        );
        startRecognition("continuous", sessionId);
      }
    } else {
      voiceSessionRef.current = {
        ...voiceSessionRef.current,
        active: false,
        mode: "idle",
      };
      if (result.ok && result.explanation) {
        if (!speakAnswer(result.explanation, sessionId, effectiveLanguage)) {
          setVoiceError("No compatible spoken voice is available; the answer remains visible.");
        }
      } else {
        setVoiceError(
          result.ok
            ? "The assistant returned no plain-language answer to speak."
            : "The assistant could not answer that question."
        );
      }
      setVoiceMode("idle");
    }
  };

  const startRecognition = (mode, existingSessionId) => {
    if (!speechRecognitionSupported) {
      setVoiceError("Voice input is not supported in this browser.");
      return;
    }
    if (isLoadingRef.current || isSpeakingRef.current) return;

    const Recognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const sessionId =
      existingSessionId ?? voiceSessionRef.current.id + 1;
    const cycleId = voiceCycleRef.current + 1;
    voiceCycleRef.current = cycleId;
    submittedCycleRef.current = null;
    voiceSessionRef.current = { id: sessionId, active: true, mode };
    setVoiceMode(mode);
    setVoiceError("");
    setInterimTranscript("");

    const recognition = new Recognition();
    recognition.continuous = mode === "continuous";
    recognition.interimResults = true;
    recognition.lang = (LANGUAGE_BY_CODE[selectedLanguage] || LANGUAGE_BY_CODE.auto).locale;
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      if (
        !mountedRef.current ||
        recognitionRef.current !== recognition ||
        voiceSessionRef.current.id !== sessionId
      ) {
        return;
      }

      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += text;
        else interimText += text;
      }

      setInterimTranscript(interimText.trim());
      const transcript = finalText.trim();
      if (!transcript || submittedCycleRef.current === cycleId) return;

      submittedCycleRef.current = cycleId;
      setInterimTranscript("");
      try {
        recognition.stop();
      } catch {
        setVoiceError("Unable to stop voice input cleanly. Please try again.");
      }
      handleVoiceTranscript(transcript, mode, sessionId);
    };

    recognition.onerror = (event) => {
      if (
        !mountedRef.current ||
        recognitionRef.current !== recognition ||
        voiceSessionRef.current.id !== sessionId
      ) {
        return;
      }
      if (event.error !== "aborted") {
        const errorMessage = {
          "not-allowed": "Microphone permission was denied.",
          "no-speech": "No speech was detected. Please try again.",
          network: "Voice recognition needs a network connection.",
        }[event.error];
        setVoiceError(
          errorMessage || "Voice input stopped unexpectedly. Please try again."
        );
      }
      setIsListening(false);
      if (mode !== "continuous" || !voiceSessionRef.current.active) {
        setVoiceMode("idle");
      }
    };

    recognition.onend = () => {
      if (!mountedRef.current || recognitionRef.current !== recognition) return;
      recognitionRef.current = null;
      setIsListening(false);
      if (
        mode === "continuous" &&
        voiceSessionRef.current.active &&
        voiceSessionRef.current.id === sessionId &&
        submittedCycleRef.current !== cycleId &&
        !isLoadingRef.current &&
        !isSpeakingRef.current
      ) {
        startRecognition("continuous", sessionId);
      } else if (mode === "push-to-talk") {
        setVoiceMode("idle");
      }
    };

    try {
      recognition.start();
      setIsListening(true);
    } catch {
      setVoiceError("Unable to start voice input. Please try again.");
      setVoiceMode("idle");
      recognitionRef.current = null;
    }
  };

  /* NEW CHAT */
  const createNewChat = () => {
    const chat = makeChat();
    setChats((prev) => [chat, ...prev]);
    setActiveChatId(chat.id);
    setSidebarOpen(false);
    textareaRef.current?.focus();
  };

  /* SEND MESSAGE */
  const sendMessage = async (overrideText, overrideLanguage) => {
    const userText = (overrideText ?? input).trim();
    if (!userText || isLoadingRef.current) {
      return { ok: false, explanation: "" };
    }

    setInput("");
    setIsLoading(true);
    const language = overrideLanguage || languageForText(selectedLanguage, userText);

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? {
              ...c,
              title: c.title === BRAND ? generateChatTitle(userText) : c.title,
              messages: [
                ...c.messages,
                { id: Date.now(), role: "user", content: userText },
              ],
            }
          : c
      )
    );

    try {
      const res = await fetch("http://127.0.0.1:8000/bot1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, language }),
      });
      const data = await res.json();
      if (!res.ok || !data?.reply || typeof data.reply !== "object") {
        throw new Error("The assistant returned an invalid response.");
      }

      if (mountedRef.current) {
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
                      content: data.reply.simpleExplanation || "",
                      raw: data.reply,
                    },
                  ],
                }
              : c
          )
        );
      }
      return {
        ok: true,
        explanation:
          typeof data.reply.simpleExplanation === "string"
            ? data.reply.simpleExplanation.trim()
            : "",
      };
    } catch {
      if (mountedRef.current) {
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
                      content:
                        "Unable to reach the server. Please try again in a moment.",
                    },
                  ],
                }
              : c
          )
        );
      }
      return { ok: false, explanation: "" };
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      voiceSessionRef.current = {
        ...voiceSessionRef.current,
        id: voiceSessionRef.current.id + 1,
        active: false,
        mode: "idle",
      };
      try {
        recognitionRef.current?.stop();
      } catch {
        // Recognition may already have ended.
      }
      recognitionRef.current = null;
      window.speechSynthesis?.cancel();
      speechRef.current = null;
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  /* THEME CLASSES */
  const pageBg = isDark ? "bg-black text-white" : "bg-white text-black";
  const headerBg = isDark ? "bg-black/90 backdrop-blur border-white/10" : "bg-white/90 backdrop-blur border-black/10";
  const chatBg = isDark ? "bg-black" : "bg-white";
  const sidebarBg = isDark ? "bg-black border-white/10" : "bg-white border-black/10";
  const inputWrap = isDark ? "bg-white/[0.04] border-white/10 focus-within:border-white/30" : "bg-black/[0.02] border-black/10 focus-within:border-black/30";
  const iconBtn = isDark ? "hover:bg-white/10 text-white/70 hover:text-white" : "hover:bg-black/5 text-black/60 hover:text-black";
  const ring = isDark ? "focus-visible:ring-white/40" : "focus-visible:ring-black/40";

  return (
    <div className={`min-h-screen ${pageBg} font-sans`}>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 h-full w-[280px] z-50 border-r flex flex-col
        transform transition-transform duration-300 ease-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 ${sidebarBg}`}
      >
        <div className={`px-5 py-4 flex items-center justify-between border-b ${isDark ? "border-white/10" : "border-black/10"}`}>
          <BrandMark />
          <button
            className={`md:hidden p-1 rounded-lg ${iconBtn}`}
            onClick={() => setSidebarOpen(false)}
            title="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={createNewChat}
            className={`w-full flex items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-medium border transition-colors
            ${isDark ? "border-white/15 hover:bg-white hover:text-black" : "border-black/15 hover:bg-black hover:text-white"}`}
          >
            <Plus size={15} /> New chat
          </button>
        </div>

        <div className="px-2 space-y-1 overflow-y-auto flex-1">
          {chats.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveChatId(c.id);
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm truncate transition-colors
              ${
                c.id === activeChatId
                  ? isDark
                    ? "bg-white/10"
                    : "bg-black/[0.06]"
                  : isDark
                  ? "hover:bg-white/5 text-white/70"
                  : "hover:bg-black/[0.03] text-black/70"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className={`p-4 border-t ${isDark ? "border-white/10" : "border-black/10"}`}>
          <button
            onClick={() => setIsDark((v) => !v)}
            className={`w-full flex items-center gap-2 justify-center rounded-xl py-2 text-xs ${iconBtn}`}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
            {isDark ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="md:ml-[280px]">
        {/* HEADER */}
        <header className={`fixed top-0 left-0 right-0 md:left-[280px] z-30 border-b ${headerBg}`}>
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className={`md:hidden p-1.5 rounded-lg ${iconBtn}`} onClick={() => setSidebarOpen(true)}>
                <Menu size={19} />
              </button>
              <button className={`p-1.5 rounded-lg ${iconBtn}`} onClick={() => navigate("/")} title="Back">
                <ArrowLeft size={19} />
              </button>
              <span className="hidden md:inline-flex opacity-90">
                <BrandMark />
              </span>
            </div>
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="language-select">Response language</label>
              <select
                id="language-select"
                value={selectedLanguage}
                onChange={(event) => {
                  stopVoiceSession();
                  setSelectedLanguage(event.target.value);
                }}
                className={`rounded-lg border px-2 py-1.5 text-xs bg-transparent outline-none ${isDark ? "border-white/15" : "border-black/15"}`}
              >
                {LANGUAGES.map((language) => (
                  <option key={language.code} value={language.code} className="text-black">
                    {language.label}
                  </option>
                ))}
              </select>
              <button
                className={`p-1.5 rounded-lg ${iconBtn}`}
                onClick={() => setIsDark(!isDark)}
                title="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </header>

        {/* CHAT */}
        <div className={`pt-[68px] pb-[150px] ${chatBg} min-h-screen`}>
          <div className="max-w-3xl mx-auto px-4">
            {isFreshChat ? (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={heroContainer}
                className="flex flex-col items-center text-center pt-20 md:pt-28"
              >
                <BrandMark size="lg" animated replayKey={activeChatId} />
                <motion.p
                  variants={heroLetter}
                  className={`mt-4 max-w-md text-sm leading-relaxed ${isDark ? "text-white/55" : "text-black/55"}`}
                >
                  {GREETING}
                </motion.p>

                <motion.div
                  variants={listStagger}
                  initial="hidden"
                  animate="visible"
                  className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-lg"
                >
                  {SUGGESTIONS.map((s, i) => (
                    <motion.button
                      key={i}
                      variants={messageVariants}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setInput(s);
                        textareaRef.current?.focus();
                      }}
                      className={`text-left text-sm px-4 py-3 rounded-2xl border transition-colors
                      ${isDark ? "border-white/10 hover:border-white/25 hover:bg-white/[0.03]" : "border-black/10 hover:border-black/25 hover:bg-black/[0.02]"}`}
                    >
                      {s}
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <div className="space-y-6 pt-2">
                <AnimatePresence initial={false}>
                  {activeChat.messages.map((m) => (
                    <motion.div
                      key={m.id}
                      variants={messageVariants}
                      initial="hidden"
                      animate="visible"
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {m.role === "user" ? (
                        <div
                          className={`px-4 py-2.5 rounded-2xl text-sm max-w-[80%] whitespace-pre-wrap
                          ${isDark ? "bg-white text-black" : "bg-black text-white"}`}
                        >
                          {m.content}
                        </div>
                      ) : (
                        <div
                          className={`group relative max-w-[85%] rounded-2xl border px-5 py-4
                          ${isDark ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-black/[0.015]"}`}
                        >
                          {m.raw && isValidLegalData(m.raw) ? (
                            <LegalResponse data={m.raw} isDark={isDark} />
                          ) : (
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                          )}
                          <div className="absolute top-2.5 right-2.5">
                            <CopyButton getText={() => textForCopy(m)} isDark={isDark} />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isLoading && (
                  <motion.div initial="hidden" animate="visible" variants={messageVariants} className="flex justify-start">
                    <ThinkingIndicator isDark={isDark} />
                  </motion.div>
                )}
                <div ref={bottomRef} />
              </div>
            )}
          </div>
        </div>

        {/* INPUT */}
        <div className={`fixed bottom-0 left-0 right-0 md:left-[280px] z-30 border-t ${headerBg}`}>
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div className={`flex items-end gap-2 rounded-2xl px-3 py-2.5 border transition-colors ${inputWrap}`}>
              <button
                onClick={() => fileRef.current?.click()}
                title="Attach a file"
                className={`p-2 rounded-xl shrink-0 ${iconBtn}`}
              >
                <Paperclip size={17} />
              </button>
              <input ref={fileRef} type="file" hidden />

              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Indian law…"
                className={`flex-1 bg-transparent resize-none outline-none text-sm py-2 max-h-40 focus-visible:ring-0 ${ring}`}
              />

              <button
                type="button"
                title={
                  isListening || isSpeaking
                    ? "Stop voice conversation"
                    : "Push to talk"
                }
                aria-label={
                  isListening || isSpeaking
                    ? "Stop voice conversation"
                    : "Start push-to-talk"
                }
                onClick={() => {
                  if (isListening || isSpeaking || voiceMode === "continuous") {
                    stopVoiceSession();
                  } else {
                    startRecognition("push-to-talk");
                  }
                }}
                disabled={isLoading}
                className={`p-2 rounded-xl shrink-0 transition-colors disabled:opacity-30 ${iconBtn} ${
                  isListening || isSpeaking ? "bg-white/15 text-white" : ""
                }`}
              >
                <Mic size={17} />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (voiceMode === "continuous") {
                    stopVoiceSession();
                  } else {
                    stopVoiceSession();
                    startRecognition("continuous");
                  }
                }}
                disabled={isLoading || isSpeaking}
                aria-pressed={voiceMode === "continuous"}
                className={`rounded-xl px-2 py-2 text-[10px] font-mono uppercase tracking-wide shrink-0 transition-colors disabled:opacity-30 ${
                  voiceMode === "continuous"
                    ? isDark
                      ? "bg-white text-black"
                      : "bg-black text-white"
                    : iconBtn
                }`}
              >
                {voiceMode === "continuous" ? "Stop" : "Continuous"}
              </button>

              <motion.button
                whileHover={input.trim() ? { scale: 1.05 } : {}}
                whileTap={input.trim() ? { scale: 0.92 } : {}}
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                title="Send"
                className={`p-2.5 rounded-xl shrink-0 transition-colors disabled:opacity-30 disabled:cursor-not-allowed
                ${isDark ? "bg-white text-black" : "bg-black text-white"}`}
              >
                <Send size={15} />
              </motion.button>
            </div>
            <div
              className={`mt-2 text-center text-[11px] font-mono tracking-wide ${
                voiceError
                  ? "text-red-400"
                  : isSpeaking
                  ? isDark
                    ? "text-white/60"
                    : "text-black/60"
                  : isListening
                  ? isDark
                    ? "text-white/60"
                    : "text-black/60"
                  : isDark
                  ? "text-white/30"
                  : "text-black/30"
              }`}
              role="status"
              aria-live="polite"
            >
              {voiceError ||
                (isSpeaking
                  ? "Speaking answer…"
                  : isListening
                  ? `Listening${interimTranscript ? `: ${interimTranscript}` : "…"}`
                  : speechRecognitionSupported
                    ? `Language: ${LANGUAGE_BY_CODE[selectedLanguage].label}. Push to talk or start continuous conversation.`
                  : "Voice input is not supported in this browser.")}
            </div>
            <p className={`mt-2 text-center text-[11px] font-mono tracking-wide ${isDark ? "text-white/30" : "text-black/30"}`}>
              {BRAND} can be inaccurate. Verify anything critical against the original Act.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}