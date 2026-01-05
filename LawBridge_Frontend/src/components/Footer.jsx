  import React from "react";

  export default function Footer() {
    return (
      <footer
        className="
          px-6 py-14
          border-t border-white/10
          bg-black/40
          backdrop-blur-md
        "
      >
        <div className="max-w-6xl mx-auto">        

          {/* Designed For */}
          <section className="text-center mb-14">
            <h2 className="text-lg md:text-xl font-semibold mb-3 text-white">
              Designed For
            </h2>
            <p className="text-white/70">
              Law students · Practicing lawyers · Legal researchers · Law firms
            </p>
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

          </div>

          {/* Bottom Bar */}
          <div className="text-center text-xs text-white/40">
            <p className="text-white/80 text-lg mb-3">
              LawBridge is built to support clarity, confidence, and correctness in legal work.
            </p>
            © {new Date().getFullYear()} LawBridge · Built for the Indian legal ecosystem
          </div>

        </div>
      </footer>
    );
  }
