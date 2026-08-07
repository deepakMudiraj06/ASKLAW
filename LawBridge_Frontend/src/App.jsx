import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

/* =========================
   CONSTANTS
========================= */
const THEME_KEY = "chat_theme";

const SAMPLE_QUERIES = [
  "What is Section 420 of the IPC?",
  "How do I file an RTI request?",
  "What are a tenant's rights in India?",
  "Explain anticipatory bail in plain terms",
  "What does a power of attorney actually do?",
];

/* =========================
   Animations
========================= */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const listContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const listItem = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const clauseFade = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.1 },
  }),
};

export default function App() {
  const navigate = useNavigate();

  /* =========================
     THEME (SESSION — SAME AS CHAT)
========================= */
  const [dark, setDark] = useState(() => {
    const stored = sessionStorage.getItem(THEME_KEY);
    if (stored === "light") return false;
    return true; // default dark
  });

  useEffect(() => {
    sessionStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  /* =========================
     HERO SEARCH
========================= */
  const [query, setQuery] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % SAMPLE_QUERIES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const submitQuery = () => {
    const q = query.trim();
    navigate(q ? `/bot1?q=${encodeURIComponent(q)}` : "/bot1");
  };

  const ink = dark ? "text-white" : "text-black";
  const inkSoft = dark ? "text-white/70" : "text-black/70";
  const inkFaint = dark ? "text-white/50" : "text-black/50";
  const hairline = dark ? "border-white/15" : "border-black/15";

  return (
    <div
      className={`min-h-[100dvh] flex flex-col transition-colors duration-500 font-body
        ${dark ? "bg-[#0a0a0a] text-white" : "bg-[#f7f5f0] text-black"}
      `}
    >
      {/* Fonts + local utility classes.
          For production, move this @import into your global stylesheet / index.html <head>. */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Newsreader', serif; font-feature-settings: 'liga' 1; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        .seal-ring { animation: seal-spin 26s linear infinite; }
        @keyframes seal-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .seal-ring { animation: none; }
        }
      `}</style>

      {/* NAVBAR */}
      <Navbar dark={dark} setDark={setDark} />

      {/* HERO SECTION */}
      <main className="flex-1 flex flex-col items-center justify-start px-6 text-center pt-[90px]">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className={`font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase mb-6 ${inkFaint}`}
        >
          An AI Companion for Indian Law
        </motion.p>

        {/* Divider */}
        <motion.hr
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className={`w-24 mb-10 ${hairline}`}
        />
        
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-5xl md:text-7xl font-medium mb-4 tracking-tight"
          >
            AskLaw
          </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className={`font-display italic text-lg md:text-xl max-w-xl mb-10 ${inkSoft}`}
        >
          Where legal knowledge becomes legal action.
        </motion.p>

        {/* Interactive search-style entry point */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="w-full max-w-xl mb-24"
        >
          <div
            className={`relative flex items-center rounded-full border px-6 py-4 transition-colors
              ${dark ? "border-white/25 bg-white/5 focus-within:border-white/60" : "border-black/25 bg-black/[0.03] focus-within:border-black/60"}
            `}
          >
            <div className="relative flex-1 text-left">
              {query.length === 0 && (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={placeholderIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className={`absolute inset-0 pointer-events-none select-none ${inkFaint}`}
                  >
                    {SAMPLE_QUERIES[placeholderIdx]}
                  </motion.span>
                </AnimatePresence>
              )}
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitQuery()}
                aria-label="Ask AskLaw a question"
                className="relative w-full bg-transparent outline-none text-base"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={submitQuery}
              aria-label="Ask AskLaw"
              className={`ml-3 shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors
                ${dark ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"}
              `}
            >
              Ask
            </motion.button>
          </div>
          <p className={`font-mono text-[11px] tracking-wide mt-3 ${inkFaint}`}>
            Type a question, or press Ask to open the assistant.
          </p>
        </motion.div>

        {/* THE ASSISTANT — single featured module (Case File Finder removed) */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full max-w-3xl mb-28"
        >
          <div
            onClick={() => navigate("/bot1")}
            className={`group relative rounded-3xl p-10 md:p-12 text-left cursor-pointer transition-all
              ${dark
                ? "bg-white/[0.06] border border-white/20 hover:bg-white/[0.1] hover:border-white/35"
                : "bg-black/[0.035] border border-black/15 hover:bg-black/[0.06] hover:border-black/30"}
            `}
          >
            <div className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-6 ${inkFaint}`}>
              File No. 01 — Core Assistant
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">
              Legal Knowledge Assistant
            </h2>
            <p className={`${inkSoft} max-w-xl mb-8 leading-relaxed`}>
              Learn legal sections, acts, and provisions with structured explanations
              designed for clarity, not confusion. Ask the way you'd ask a person —
              get an answer grounded in the actual text of the law.
            </p>
            <span
              className={`inline-flex items-center gap-2 text-sm font-medium transition-transform group-hover:translate-x-1
                ${ink}`}
            >
              Open the assistant
              <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </motion.section>

        {/* NARRATIVE */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl text-left mb-28"
        >
          <h2 className="font-display text-2xl md:text-3xl font-medium mb-6">
            Built for How Law Is Actually Practiced
          </h2>
          <p className={`${inkSoft} mb-4 leading-relaxed`}>
            Legal professionals don't need more information — they need the
            <span className={`font-medium ${ink}`}> right information </span>
            at the right time.
          </p>
          <p className={`${inkSoft} leading-relaxed`}>
            AskLaw bridges the gap between raw legal text and practical understanding,
            turning dense sections and provisions into explanations anyone can act on —
            whether that's an advocate preparing a brief or a citizen trying to
            understand their own rights.
          </p>
        </motion.section>

        {/* HOW IT WORKS — a genuine sequence, numbered like a clause list */}
        <motion.section
          variants={listContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`w-full max-w-4xl mb-28 border-t ${hairline}`}
        >
          <h2 className="font-display text-2xl md:text-3xl font-medium mt-12 mb-10 text-left">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
            {[
              {
                n: "§ 01",
                title: "Ask plainly",
                desc: "Type your question the way you'd say it out loud. No legal jargon required.",
              },
              {
                n: "§ 02",
                title: "Get a grounded answer",
                desc: "Every explanation is tied to the actual section, act, or provision it comes from.",
              },
              {
                n: "§ 03",
                title: "Understand, then act",
                desc: "Walk away knowing not just what the law says, but what it means for your situation.",
              },
            ].map((step) => (
              <motion.div key={step.n} variants={listItem}>
                <div className={`font-mono text-sm mb-3 ${inkFaint}`}>{step.n}</div>
                <h3 className="font-display text-xl mb-2">{step.title}</h3>
                <p className={`${inkSoft} text-sm leading-relaxed`}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* WHO IT SERVES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`w-full max-w-4xl mb-28 border-t ${hairline} pt-12`}
        >
          <h2 className="font-display text-2xl md:text-3xl font-medium mb-10 text-left">
            Made for Both Sides of the Law Book
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
            {[
              {
                title: "For Legal Professionals",
                items: [
                  "Cross-check sections and provisions in seconds, not hours",
                  "Build arguments on a clear, sourced reading of the law",
                  "Move faster through routine research so you can focus on strategy",
                ],
              },
              {
                title: "For Everyday Citizens",
                items: [
                  "Understand your rights before you need to hire a lawyer",
                  "Ask about a law the way you'd ask a knowledgeable friend",
                  "Get plain-language answers you can actually use",
                ],
              },
            ].map((col) => (
              <div
                key={col.title}
                className={`rounded-2xl p-8 border ${hairline} ${dark ? "bg-white/[0.03]" : "bg-black/[0.02]"}`}
              >
                <h3 className="font-display text-xl mb-5">{col.title}</h3>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item} className={`flex gap-3 text-sm leading-relaxed ${inkSoft}`}>
                      <span className={`shrink-0 ${inkFaint}`} aria-hidden="true">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* TRUST BAR */}
        <motion.section
          variants={listContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`w-full max-w-4xl mb-28 border-t border-b ${hairline} py-10`}
        >
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-8">
            {[
              { label: "Coverage", value: "Major Indian Acts & Sections" },
              { label: "Availability", value: "24/7, No Appointment" },
              { label: "Voice", value: "Plain Language, No Jargon" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={listItem} className="text-center">
                <div className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-2 ${inkFaint}`}>
                  {stat.label}
                </div>
                <div className="font-display text-lg">{stat.value}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* HIGHLIGHTS */}
        <motion.section
          variants={listContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mb-28"
        >
          <motion.div className="flex flex-wrap justify-center gap-4">
            {[
              "Explain Legal Sections Clearly",
              "Ground Answers in the Actual Text",
              "Support Legal Drafting",
              "Save Research Time",
              "Built for the Indian Legal System",
            ].map((item) => (
              <motion.span
                key={item}
                variants={listItem}
                whileHover={{ scale: 1.08 }}
                className={`px-5 py-2 rounded-full text-sm border
                  ${dark ? "bg-white/10 border-white/20 text-white/80" : "bg-black/5 border-black/10 text-black/80"}
                `}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.section>

        {/* FINAL CTA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center px-6 mb-20"
        >
          <div className="max-w-2xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">
              Start Your Legal Research With Confidence
            </h2>
            <p className={`${inkSoft} mb-10`}>
              AskLaw is designed to assist you at every step.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/bot1")}
              className={`px-9 py-3.5 rounded-full font-medium transition-all
                ${dark ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"}
              `}
            >
              Explore Legal Knowledge
            </motion.button>
          </div>
        </motion.section>

        {/* DISCLAIMER — small print, styled like a closing clause */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`max-w-xl text-xs leading-relaxed mb-24 font-mono ${inkFaint}`}
        >
          AskLaw explains the law — it does not replace a lawyer. For matters
          affecting your rights, property, or freedom, consult a licensed advocate.
        </motion.p>
      </main>

      {/* FOOTER */}
      <Footer dark={dark} />
    </div>
  );
}