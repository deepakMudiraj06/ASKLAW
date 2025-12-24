import React from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <form
        className="
          w-full max-w-lg
          bg-[#171717]
          rounded-2xl
          px-8 py-6
          flex flex-col gap-6
          transition-transform duration-300
          hover:scale-[1.02]
          border border-white/10
        "
      >
        {/* Heading */}
        <h2 className="text-center text-white text-xl font-semibold my-4">
          Create Account
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Full Name */}
          <div className="flex items-center gap-3 bg-[#171717] rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className="text-white text-lg">👤</span>
            <input
              type="text"
              placeholder="Full Name"
              className="bg-transparent outline-none border-none text-white placeholder-white/50 w-full"
            />
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 bg-[#171717] rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className="text-white text-lg font-semibold">@</span>
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent outline-none border-none text-white placeholder-white/50 w-full"
            />
          </div>

          {/* Phone Number (with country code) */}
          <div className="flex items-center gap-3 bg-[#171717] rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <span className="text-white text-sm opacity-80">+91</span>
            <input
              type="tel"
              placeholder="Phone Number"
              className="bg-transparent outline-none border-none text-white placeholder-white/50 w-full"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 bg-[#171717] rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <svg
              className="w-5 h-5 text-white"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
            </svg>
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none border-none text-white placeholder-white/50 w-full"
            />
          </div>

          {/* Confirm Password (full width) */}
          <div className="md:col-span-2 flex items-center gap-3 bg-[#171717] rounded-full px-4 py-3 shadow-inner shadow-black/60">
            <svg
              className="w-5 h-5 text-white"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
            </svg>
            <input
              type="password"
              placeholder="Confirm Password"
              className="bg-transparent outline-none border-none text-white placeholder-white/50 w-full"
            />
          </div>
        </div>

        {/* Sign Up */}
        <button
          type="submit"
          className="
            mt-2
            w-full
            py-2
            rounded-md
            bg-[#252525]
            text-white
            hover:bg-black
            transition-all
          "
        >
          Sign Up
        </button>

        {/* Login Redirect */}
        <p className="text-center text-sm text-white/60">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-white hover:underline"
          >
            Login
          </button>
        </p>

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-white/40 text-sm hover:text-white transition"
        >
          ← Back to Home
        </button>
      </form>
    </div>
  );
}
