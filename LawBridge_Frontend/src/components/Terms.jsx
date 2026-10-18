// // import React from "react";
// // import Navbar from "./Navbar";
// // import Footer from "./Footer";
// // import { motion } from "framer-motion";

// // const sectionAnim = {
// //   hidden: { opacity: 0, y: 30 },
// //   visible: {
// //     opacity: 1,
// //     y: 0,
// //     transition: { duration: 0.5, ease: "easeOut" },
// //   },
// // };

// // export default function Terms() {
// //   return (
// //     <div className="min-h-screen bg-black text-white flex flex-col">
// //       <Navbar />

// //       <main className="flex-1 px-6 pt-[90px] pb-24">
// //         <div className="max-w-4xl mx-auto">

// //           {/* Title */}
// //           <motion.h1
// //             variants={sectionAnim}
// //             initial="hidden"
// //             animate="visible"
// //             className="text-3xl md:text-4xl font-bold mb-6 text-center"
// //           >
// //             Terms & Conditions
// //           </motion.h1>

// //           <p className="text-white/60 text-sm text-center mb-12">
// //             Last updated: {new Date().toLocaleDateString()}
// //           </p>

// //           {/* Sections */}
// //           {[
// //             {
// //               title: "1. Acceptance of Terms",
// //               content:
// //                 "By accessing or using LawBridge, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our platform.",
// //             },
// //             {
// //               title: "2. About LawBridge",
// //               content:
// //                 "LawBridge is a legal knowledge and research assistance platform designed to help users understand legal concepts, sections, and case laws within the Indian legal system.",
// //             },
// //             {
// //               title: "3. Eligibility",
// //               content:
// //                 "You must be at least 18 years old or have legal parental/guardian consent to use this platform.",
// //             },
// //             {
// //               title: "4. Use of Services",
// //               content:
// //                 "You agree to use LawBridge only for lawful purposes. Any misuse, abuse, or attempt to exploit the platform is strictly prohibited.",
// //             },
// //             {
// //               title: "5. No Legal Advice Disclaimer",
// //               content:
// //                 "LawBridge does NOT provide legal advice. All information is for educational and informational purposes only. Always consult a qualified legal professional for legal matters.",
// //             },
// //             {
// //               title: "6. User Responsibilities",
// //               content:
// //                 "You are responsible for the accuracy of information you provide and for maintaining the confidentiality of your account credentials.",
// //             },
// //             {
// //               title: "7. Intellectual Property",
// //               content:
// //                 "All content, design, logos, and software used on LawBridge are the intellectual property of LawBridge and may not be copied or redistributed without permission.",
// //             },
// //             {
// //               title: "8. Privacy & Data",
// //               content:
// //                 "Your use of LawBridge is also governed by our Privacy Policy. We respect your data and handle it responsibly.",
// //             },
// //             {
// //               title: "9. Limitation of Liability",
// //               content:
// //                 "LawBridge shall not be liable for any direct, indirect, or consequential damages arising from the use of our platform.",
// //             },
// //             {
// //               title: "10. Third-Party Links",
// //               content:
// //                 "LawBridge may contain links to third-party websites. We are not responsible for the content or practices of those websites.",
// //             },
// //             {
// //               title: "11. Termination",
// //               content:
// //                 "We reserve the right to suspend or terminate access to LawBridge at any time if these terms are violated.",
// //             },
// //             {
// //               title: "12. Changes to Terms",
// //               content:
// //                 "We may update these Terms & Conditions at any time. Continued use of the platform implies acceptance of the revised terms.",
// //             },
// //             {
// //               title: "13. Governing Law",
// //               content:
// //                 "These Terms are governed by and interpreted in accordance with the laws of India.",
// //             },
// //             {
// //               title: "14. Contact Information",
// //               content:
// //                 "If you have any questions about these Terms, please contact us at support@lawbridge.ai.",
// //             },
// //           ].map((item, index) => (
// //             <motion.section
// //               key={index}
// //               variants={sectionAnim}
// //               initial="hidden"
// //               whileInView="visible"
// //               viewport={{ once: true }}
// //               className="mb-8"
// //             >
// //               <h2 className="text-xl font-semibold mb-2">
// //                 {item.title}
// //               </h2>
// //               <p className="text-white/70 leading-relaxed">
// //                 {item.content}
// //               </p>
// //             </motion.section>
// //           ))}
// //         </div>
// //       </main>

// //       <Footer />
// //     </div>
// //   );
// // }


// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Terms() {
//   const navigate = useNavigate();

//   return (
//     <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
      
//       {/* Back Button */}
//       <button
//         onClick={() => navigate("/")}
//         style={{
//           marginBottom: "20px",
//           padding: "8px 14px",
//           backgroundColor: "black",
//           color: "white",
//           border: "none",
//           cursor: "pointer",
//         }}
//       >
//         ← Back to Home
//       </button>

//       <h1>Terms and Conditions</h1>

//       <p>
//         Welcome to <strong>LawBridge</strong>. By using this website, you agree to
//         comply with the following terms and conditions.
//       </p>

//       <h3>1. Purpose of the Website</h3>
//       <p>
//         LawBridge is an educational and informational platform that provides
//         general legal knowledge. It does not offer legal advice.
//       </p>

//       <h3>2. User Responsibilities</h3>
//       <p>
//         Users are responsible for how they use the information available on this
//         website. Any reliance on the content is at your own risk.
//       </p>

//       <h3>3. Intellectual Property</h3>
//       <p>
//         All content, text, and materials available on LawBridge are the property
//         of LawBridge unless otherwise stated.
//       </p>

//       <h3>4. Privacy</h3>
//       <p>
//         We respect user privacy. Any personal information shared will be handled
//         responsibly and securely.
//       </p>

//       <h3>5. Limitation of Liability</h3>
//       <p>
//         LawBridge shall not be held liable for any direct or indirect damages
//         arising from the use of this website.
//       </p>

//       <h3>6. Changes to Terms</h3>
//       <p>
//         These terms may be updated at any time without prior notice.
//       </p>

//       <h3>7. Contact Information</h3>
//       <p>
//         For questions regarding these terms, please contact us through the
//         official LawBridge website.
//       </p>
//     </div>
//   );
// }

// export default Terms;


import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Terms() {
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

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Terms & Conditions
          </h1>

          <p className="text-white/60 text-sm text-center mb-10">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          {/* Terms Content */}
          <section className="space-y-8 text-white/70 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By using LawBridge, you agree to comply with these Terms & Conditions.
                If you do not agree, please do not use the website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                2. About LawBridge
              </h2>
              <p>
                LawBridge is an informational platform designed to assist users with
                legal knowledge and case law research.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                3. No Legal Advice
              </h2>
              <p>
                The content provided on LawBridge is for educational purposes only
                and does not constitute legal advice.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                4. User Responsibilities
              </h2>
              <p>
                Users agree not to misuse the platform or engage in unlawful activities.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                5. Intellectual Property
              </h2>
              <p>
                All content and design elements belong to LawBridge and may not be
                reused without permission.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                6. Limitation of Liability
              </h2>
              <p>
                LawBridge is not responsible for any loss arising from use of the platform.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                7. Governing Law
              </h2>
              <p>
                These terms are governed by the laws of India.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                8. Contact
              </h2>
              <p>
                For any questions, contact us at support@lawbridge.ai
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

