import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

const THEME_KEY = "chat_theme";

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* =========================
     THEME TOGGLE (SESSION)
  ========================= */
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    sessionStorage.setItem(THEME_KEY, next ? "dark" : "light");
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
      className="w-full flex justify-center sticky top-6 z-50 px-4"
    >
      <div
        className={`
          w-full max-w-3xl
          flex items-center justify-between
          px-6 sm:px-8 py-2
          rounded-full
          shadow-lg
          backdrop-blur-xl
          transition-all duration-300
          ${
            dark
              ? `
                border border-white/20
                ${scrolled ? "bg-white/20" : "bg-white/10"}
                text-white
              `
              : `
                border border-black/20
                ${scrolled ? "bg-black/10" : "bg-black/5"}
                text-black
              `
          }
        `}
      >
        {/* BRAND */}
        <div
          onClick={() => navigate("/")}
          className={`
            text-lg sm:text-xl font-semibold tracking-wide cursor-pointer
            ${dark ? "text-white" : "text-black"}
          `}
        >
          LawBridge
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* THEME TOGGLE ICON */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`
              p-2 rounded-full transition
              ${
                dark
                  ? "hover:bg-white/10 text-white"
                  : "hover:bg-black/10 text-black"
              }
            `}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* LOGIN */}
          <button
            onClick={() => navigate("/login")}
            className={`
              px-4 sm:px-5 py-2
              rounded-xl
              text-sm font-medium
              transition-all duration-300
              ${
                dark
                  ? "text-white hover:bg-white/10"
                  : "text-black hover:bg-black/10"
              }
            `}
          >
            Login
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
