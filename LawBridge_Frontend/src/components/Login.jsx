import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(true);

  const cardBg = isDark ? "bg-[#171717]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-black";
  const inputBg = isDark ? "bg-[#171717]" : "bg-white";
  const placeholder = isDark ? "placeholder-white/50" : "placeholder-black/40";

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <form
        className={`
          relative
          w-full max-w-sm
          ${cardBg}
          rounded-2xl
          px-8 py-6
          flex flex-col gap-4
          transition-colors
          hover:scale-[1.03]
          border border-white/10
        `}
      >
        {/* 🌙 / ☀️ Toggle */}
        <button
          type="button"
          onClick={() => setIsDark(!isDark)}
          className={`absolute top-4 right-4 text-xl ${textColor}`}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* Heading */}
        <h2 className={`text-center ${textColor} text-xl font-semibold my-4`}>
          Login
        </h2>

        {/* Username */}
        <div className="flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
          <span className={`${textColor} text-lg font-semibold`}>@</span>

          <input
            type="text"
            placeholder="Phone number or Email"
            className={`
              bg-transparent
              outline-none
              border-none
              ${textColor}
              ${placeholder}
              w-full
            `}
          />
        </div>

        {/* Password */}
        <div className="flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
          <svg
            className={`w-5 h-5 ${textColor}`}
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
          </svg>

          <input
            type="password"
            placeholder="Password"
            className={`
              bg-transparent
              outline-none
              border-none
              ${textColor}
              ${placeholder}
              w-full
            `}
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            className={`${textColor}/60 text-sm hover:${textColor} transition`}
          >
            Forgot password?
          </button>
        </div>

        {/* Login Button (unchanged design) */}
        <button
          type="submit"
          className="
            mt-4
            w-full
            py-2
            rounded-md
            bg-[#252525]
            text-white
            hover:bg-black
            transition-all
          "
        >
          Login
        </button>

        {/* Sign Up */}
        <p className={`text-center text-sm ${textColor}/60 mt-4`}>
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className={`${textColor} hover:underline`}
          >
            Sign up
          </button>
        </p>

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className={`${textColor}/40 text-sm mt-6 hover:${textColor} transition`}
        >
          ← Back to Home
        </button>
      </form>
    </div>
  );
}
