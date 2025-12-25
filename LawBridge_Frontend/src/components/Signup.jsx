import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(true);

  const cardBg = isDark ? "bg-[#171717]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-black";
  const placeholder = isDark
    ? "placeholder-white/50"
    : "placeholder-black/40";

  const handleGoogleSignup = () => {
    console.log("Continue with Google");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <form
        className={`
          relative
          w-full max-w-lg
          ${cardBg}
          rounded-2xl
          px-6
          py-5
          flex flex-col gap-5
          transition-colors duration-300
          border border-white/10
        `}
      >
        {/* Theme Toggle */}
        <button
          type="button"
          onClick={() => setIsDark(!isDark)}
          className={`absolute top-4 right-4 text-xl ${textColor}`}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* Heading */}
        <h2 className={`text-center ${textColor} text-xl font-semibold`}>
          Create Account
        </h2>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className={`${textColor} text-lg`}>👤</span>
            <input
              type="text"
              placeholder="Full Name"
              className={`bg-transparent w-full outline-none border-none ${textColor} ${placeholder}`}
            />
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className={`${textColor} text-lg font-semibold`}>@</span>
            <input
              type="email"
              placeholder="Email Address"
              className={`bg-transparent w-full outline-none border-none ${textColor} ${placeholder}`}
            />
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className={`${textColor} text-sm opacity-80`}>+91</span>
            <input
              type="tel"
              placeholder="Phone Number"
              className={`bg-transparent w-full outline-none border-none ${textColor} ${placeholder}`}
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
              className={`bg-transparent w-full outline-none border-none ${textColor} ${placeholder}`}
            />
          </div>

          {/* Confirm Password */}
          <div className="md:col-span-2 flex items-center gap-3 rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <svg
              className={`w-5 h-5 ${textColor}`}
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
            </svg>
            <input
              type="password"
              placeholder="Confirm Password"
              className={`bg-transparent w-full outline-none border-none ${textColor} ${placeholder}`}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-white/10" />
          <span className={`${textColor} text-sm opacity-60`}>
            OR
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Continue with Google */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className={`
            w-full
            flex items-center justify-center gap-3
            py-2.5
            rounded-md
            border border-white/10
            ${textColor}
            hover:bg-black/5
            transition
          `}
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-sm font-medium">
            Continue with Google
          </span>
        </button>

        {/* Sign Up */}
        <button
          type="submit"
          className="
            w-full
            py-2.5
            rounded-md
            bg-[#252525]
            text-white
            hover:bg-black
            transition-all
          "
        >
          Sign Up
        </button>

        {/* Login */}
        <p className={`text-center text-sm ${textColor}/60`}>
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className={`${textColor} hover:underline`}
          >
            Login
          </button>
        </p>

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className={`${textColor}/40 text-sm hover:${textColor}`}
        >
          ← Back to Home
        </button>
      </form>
    </div>
  );
}
