import React from "react";

export default function Footer({ dark }) {
  return (
    <footer
      className={`
        px-6 py-14
        backdrop-blur-md
        transition-colors duration-300
        ${
          dark
            ? "bg-black/40 border-t border-white/10 text-white"
            : "bg-white/70 border-t border-black/10 text-black"
        }
      `}
    >
      <div className="max-w-6xl mx-auto">

        {/* Designed For */}
        <section className="text-center mb-14">
          <h2
            className={`
              text-lg md:text-xl font-semibold mb-3
              ${dark ? "text-white" : "text-black"}
            `}
          >
            Designed For
          </h2>
          <p className={dark ? "text-white/70" : "text-black/70"}>
            Law students · Practicing lawyers · Legal researchers · Law firms
          </p>
        </section>

        {/* Divider */}
        <hr
          className={`mb-14 ${dark ? "border-white/10" : "border-black/10"}`}
        />

        {/* Footer Content */}
        <div
          className={`
            grid grid-cols-1 md:grid-cols-3 gap-10 text-sm mb-14
            ${dark ? "text-white/70" : "text-black/70"}
          `}
        >
          {/* Brand */}
          <div>
            <h2
              className={`text-lg font-semibold mb-2 ${
                dark ? "text-white" : "text-black"
              }`}
            >
              LawBridge
            </h2>
            <p className="leading-relaxed">
              Where legal knowledge transforms into meaningful legal action.
            </p>
<<<<<<< HEAD
          </section>

          {/* Divider */}
          <hr className="border-white/10 mb-14" />

          {/* Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-white/70 mb-14">
            
            {/* Brand */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">
                LawBridge
              </h2>
              <p className="leading-relaxed">
                Where legal knowledge transforms into meaningful legal action.
              </p>
            </div>

            {/* Legal Links */}
            <div>
              <p className="font-medium text-white mb-3">Legal</p>
              <p
               onClick={() => window.location.href = "/terms"}
               className="hover:text-white cursor-pointer mb-1"
              >
              Terms & Conditions
              </p>


              <p
               onClick={() => window.location.href = "/privacy"}
               className="hover:text-white cursor-pointer"
              >
              Privacy Policy
              </p>

            </div>

            {/* Contact */}
            <div>
              <p className="font-medium text-white mb-3">Contact</p>
              <p>support@lawbridge.ai</p>
              <p className="text-white/50 text-xs mt-2">
                Support available during business hours
              </p>
            </div>

=======
>>>>>>> 12db73d911bd0210490358eefedaacbfa781749d
          </div>

          {/* Legal Links */}
          <div>
            <p
              className={`font-medium mb-3 ${
                dark ? "text-white" : "text-black"
              }`}
            >
              Legal
            </p>
            <p
              className={`
                cursor-pointer mb-1 transition
                ${dark ? "hover:text-white" : "hover:text-black"}
              `}
            >
              Terms & Conditions
            </p>
            <p
              className={`
                cursor-pointer transition
                ${dark ? "hover:text-white" : "hover:text-black"}
              `}
            >
              Privacy Policy
            </p>
          </div>

          {/* Contact */}
          <div>
            <p
              className={`font-medium mb-3 ${
                dark ? "text-white" : "text-black"
              }`}
            >
              Contact
            </p>
            <p>support@lawbridge.ai</p>
            <p className={dark ? "text-white/50" : "text-black/50 text-xs mt-2"}>
              Support available during business hours
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`
            text-center text-xs
            ${dark ? "text-white/40" : "text-black/40"}
          `}
        >
          <p
            className={`text-lg mb-3 ${
              dark ? "text-white/80" : "text-black/80"}
            `}
          >
            LawBridge is built to support clarity, confidence, and correctness in legal work.
          </p>
          © {new Date().getFullYear()} LawBridge · Built for the Indian legal ecosystem
        </div>

      </div>
    </footer>
  );
}
