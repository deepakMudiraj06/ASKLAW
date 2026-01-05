import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Navbar({ dark }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          px-8 py-2
          rounded-full
          shadow-lg
          transition-all duration-300
          backdrop-blur-xl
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
        {/* Brand */}
        <div
          onClick={() => navigate("/")}
          className={`
            text-xl font-semibold tracking-wide cursor-pointer
            transition-colors
            ${dark ? "text-white" : "text-black"}
          `}
        >
          LawBridge
        </div>

        {/* Login */}
        <button
          onClick={() => navigate("/login")}
          className={`
            px-5 py-2
            rounded-xl
            font-medium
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
    </motion.nav>
  );
}
