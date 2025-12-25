import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

/* Fade + slide up for sections */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* Container for staggered right → left animation */
const listContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

/* Each list item animation */
const listItem = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[100dvh] bg-black text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-start px-6 text-center pt-[70px]">
        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-sm md:text-base text-white/70 tracking-wide mb-6"
        >
          Where Legal Knowledge Becomes Legal Action.
        </motion.p>

        {/* Divider */}
        <motion.hr
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="w-24 border-white/20 mb-10"
        />

        {/* Title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          LawBridge
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-base md:text-lg text-white/80 max-w-xl mb-20"
        >
          Craft arguments that stand up to judgment.
        </motion.p>

        {/* Core Bots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-28">
          {[
            {
              title: "Legal Knowledge Assistant",
              desc:
                "Learn legal sections, acts, and provisions with structured explanations designed for clarity, not confusion.",
              path: "/bot1",
            },
            {
              title: "Case File Finder",
              desc:
                "Instantly find relevant case laws and judgments to support your legal research and strengthen arguments.",
              path: "/bot2",
            },
          ].map((bot) => (
            <motion.div
              key={bot.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => navigate(bot.path)}
              className="
                rounded-2xl
                bg-white/10
                backdrop-blur-md
                border border-white/20
                p-8
                cursor-pointer
                transition-colors
                hover:bg-white/20
              "
            >
              <h2 className="text-xl font-semibold mb-3">{bot.title}</h2>
              <p className="text-white/70 leading-relaxed">{bot.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Narrative */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl text-left mb-28"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Built for How Law Is Actually Practiced
          </h2>
          <p className="text-white/70 leading-relaxed mb-4">
            Legal professionals don’t need more information — they need the
            <span className="text-white"> right information </span>
            at the right time.
          </p>
          <p className="text-white/70 leading-relaxed">
            LawBridge bridges the gap between raw legal text and practical legal
            understanding by combining structured legal knowledge with intelligent
            case discovery.
          </p>
        </motion.section>

        {/* Highlights */}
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
              "Find Relevant Case Laws",
              "Support Legal Drafting",
              "Save Research Time",
              "Built for Indian Legal System",
            ].map((item) => (
              <motion.span
                key={item}
                variants={listItem}
                whileHover={{ scale: 1.08 }}
                className="
                  px-5 py-2
                  rounded-full
                  bg-white/10
                  border border-white/20
                  text-sm text-white/80
                "
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.section>
      </main>

      {/* Final CTA */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex justify-center px-6 mb-32"
      >
        <div className="max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Start Your Legal Research With Confidence
          </h2>
          <p className="text-white/70 mb-10">
            Whether you need clarity on legal provisions or support from case law,
            LawBridge is designed to assist you at every step.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/bot1")}
              className="px-8 py-3 rounded-full bg-white text-black font-medium"
            >
              Explore Legal Knowledge
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/bot2")}
              className="px-8 py-3 rounded-full border border-white/30 text-white"
            >
              Find Relevant Case Laws
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
