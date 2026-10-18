import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

import Navbar from "./Navbar";
import Footer from "./Footer";

const sectionAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Privacy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <main className="flex-1 px-6 pt-[90px] pb-24">
        <div className="max-w-4xl mx-auto">

          {/* 🔙 Back Button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/60 hover:text-white transition mb-6"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">Back to Home</span>
          </button>

          {/* 🏷️ Title */}
          <motion.h1
            variants={sectionAnim}
            initial="hidden"
            animate="visible"
            className="text-3xl md:text-4xl font-bold mb-4 text-center"
          >
            Privacy Policy
          </motion.h1>

          {/* Date */}
          <p className="text-white/60 text-sm text-center mb-12">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          {/* Privacy Sections */}
          {[
            {
              title: "1. Introduction",
              content:
                "LawBridge values your privacy. This Privacy Policy explains how we collect, use, and protect your personal information.",
            },
            {
              title: "2. Information We Collect",
              content:
                "We may collect basic personal information such as name, email address, and usage data to improve our services.",
            },
            {
              title: "3. How We Use Your Information",
              content:
                "Your information is used to provide, maintain, and improve LawBridge, and to communicate important updates.",
            },
            {
              title: "4. Data Protection",
              content:
                "We implement reasonable security measures to protect your data from unauthorized access or disclosure.",
            },
            {
              title: "5. Cookies",
              content:
                "LawBridge may use cookies to enhance user experience. You can control cookie settings through your browser.",
            },
            {
              title: "6. Third-Party Services",
              content:
                "We may use third-party tools for analytics or hosting. These services follow their own privacy policies.",
            },
            {
              title: "7. Data Sharing",
              content:
                "We do not sell or rent your personal data. Information is shared only when required by law.",
            },
            {
              title: "8. User Rights",
              content:
                "You have the right to access, update, or request deletion of your personal data.",
            },
            {
              title: "9. Children’s Privacy",
              content:
                "LawBridge does not knowingly collect personal data from children under the age of 13.",
            },
            {
              title: "10. Policy Updates",
              content:
                "We may update this Privacy Policy periodically. Continued use of the platform implies acceptance of changes.",
            },
            {
              title: "11. Contact Us",
              content:
                "If you have any questions regarding this Privacy Policy, contact us at support@lawbridge.ai.",
            },
          ].map((item, index) => (
            <motion.section
              key={index}
              variants={sectionAnim}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-xl font-semibold mb-2">
                {item.title}
              </h2>
              <p className="text-white/70 leading-relaxed">
                {item.content}
              </p>
            </motion.section>
          ))}

        </div>
      </main>

      <Footer />
    </div>
  );
}
