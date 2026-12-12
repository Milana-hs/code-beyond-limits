// "use client";

// import React from "react";
// import { motion } from "framer-motion";

// export default function Rules() {
//   const fadeUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: (i) => ({
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, delay: i * 0.1 },
//     }),
//   };

//   return (
//     <div className="min-h-screen bg-[#0a0a0a] py-16 px-4 text-gray-300">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-20"
//         >
//           <h1 className="text-5xl md:text-6xl font-pixel text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
//             Rules & Regulations
//           </h1>
//           <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 mx-auto shadow-[0_0_10px_rgba(0,255,255,0.3)] rounded-full"></div>
//         </motion.div>

//         {/* === SECTION: AI Guidelines === */}
//         <motion.section
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//         >
//           <motion.h2
//             variants={fadeUp}
//             custom={0}
//             className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
//           >
//             Responsible Use of AI & APIs – Guidelines
//           </motion.h2>

//           <div className="space-y-8">
//             {[
//               {
//                 title: "Permitted Usage",
//                 text: [
//                   "Participants may use AI tools and APIs (e.g., ChatGPT, TensorFlow, MidJourney) to assist in prototyping, analysis, or creative tasks.",
//                   "AI is allowed as a supportive tool, but the core idea, coding, and implementation must be developed by the team.",
//                 ],
//               },
//               {
//                 title: "Transparency Requirement",
//                 text: [
//                   "Teams must clearly disclose all AI tools, APIs, and external datasets used.",
//                   "A short note describing how AI or APIs contributed to the project is mandatory during submission.",
//                 ],
//               },
//               {
//                 title: "Original Contribution",
//                 text: [
//                   "Over-reliance on AI without meaningful participant input will be penalized.",
//                   "Creativity, coding, design, and problem-solving should be primarily driven by the participants.",
//                 ],
//               },
//               {
//                 title: "Judging Consideration",
//                 text: [
//                   "Responsible and transparent AI usage will be viewed positively.",
//                   "Judges will consider innovation, impact, feasibility, usability, and alignment with the theme.",
//                 ],
//               },
//             ].map((rule, i) => (
//               <motion.div
//                 key={i}
//                 variants={fadeUp}
//                 custom={i + 1}
//                 whileHover={{ scale: 1.02 }}
//                 className="bg-gradient-to-br from-[#141414] to-[#1f1f1f] rounded-2xl p-6 border border-gray-800 shadow-[0_0_15px_rgba(0,255,255,0.05)] backdrop-blur-md"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-bold shadow-md">
//                     {i + 1}
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-white mb-2">
//                       {rule.title}
//                     </h3>
//                     {rule.text.map((t, idx) => (
//                       <p key={idx} className="text-gray-400 mb-2">
//                         {t}
//                       </p>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>

//         {/* === SECTION: Basic Rules === */}
//         <motion.section
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="mt-20"
//         >
//           <motion.h2
//             variants={fadeUp}
//             custom={0}
//             className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
//           >
//             Basic Rules
//           </motion.h2>

//           <motion.div
//             variants={fadeUp}
//             custom={1}
//             className="bg-gradient-to-br from-[#141414] to-[#1f1f1f] rounded-2xl p-8 border border-gray-800 shadow-[0_0_20px_rgba(0,255,255,0.05)]"
//           >
//             <ul className="space-y-4">
//               {[
//                 "Team Size: 2 to 4 members per team.",
//                 "All submissions must be original and developed during the hackathon period.",
//                 "Use of pre-built templates, datasets, or code snippets must be mentioned in documentation.",
//                 "Internet access is permitted for development and research.",
//                 "Participants must comply with Responsible AI Usage Guidelines.",
//                 "Teams must present their ideas and demos before the judges.",
//                 "Judges' decisions are final and binding.",
//                 "Any form of plagiarism will lead to disqualification.",
//                 "Maintain professional and respectful behavior.",
//                 "Participants must follow SRMIST's code of conduct.",
//                 "Participants must bring their own belongings and equipment.",
//               ].map((rule, i) => (
//                 <li
//                   key={i}
//                   className="flex items-start hover:text-white transition-colors"
//                 >
//                   <span className="text-cyan-400 mr-3 mt-1">•</span>
//                   <span>{rule}</span>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         </motion.section>

//         {/* === SECTION: Judging Criteria === */}
//         <motion.section
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="mt-20"
//         >
//           <motion.h2
//             variants={fadeUp}
//             custom={0}
//             className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
//           >
//             Judging Criteria Overview
//           </motion.h2>

//           <motion.div
//             variants={fadeUp}
//             custom={1}
//             className="bg-gradient-to-br from-[#141414] to-[#1f1f1f] rounded-2xl p-8 border border-gray-800 shadow-[0_0_20px_rgba(0,255,255,0.05)]"
//           >
//             <p className="text-xl text-gray-300 mb-8">
//               Projects will be evaluated based on:
//             </p>

//             <div className="grid sm:grid-cols-2 gap-6">
//               {[
//                 "Innovation and creativity",
//                 "Impact and real-world relevance",
//                 "Technical feasibility and implementation",
//                 "Design and usability",
//                 'Alignment with the theme "Code Beyond Limits"',
//                 "Responsible use of technology and AI",
//               ].map((criteria, i) => (
//                 <motion.div
//                   key={i}
//                   whileHover={{ scale: 1.03 }}
//                   className="p-5 bg-[#1a1a1a]/70 border border-gray-800 rounded-xl text-white hover:border-cyan-400/40 transition-all duration-300"
//                 >
//                   {criteria}
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </motion.section>

//         {/* === SECTION: Regulations === */}
//         <motion.section
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="mt-20"
//         >
//           <motion.h2
//             variants={fadeUp}
//             custom={0}
//             className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
//           >
//             Regulations
//           </motion.h2>

//           <div className="space-y-8">
//             {[
//               {
//                 title: "Eligibility",
//                 points: [
//                   "The hackathon is open to students of SRM Institute of Science and Technology.",
//                 ],
//               },
//               {
//                 title: "Team Formation",
//                 points: [
//                   "Teams can consist of 2 to 4 members.",
//                   "Inter-departmental teams are allowed.",
//                   "Team names must be submitted during registration.",
//                 ],
//               },
//               {
//                 title: "Project Development",
//                 points: [
//                   "Projects must be developed only during the hackathon period.",
//                   "Use of AI tools and open-source libraries is allowed with credits.",
//                   "Plagiarism or old projects is strictly prohibited.",
//                 ],
//               },
//               {
//                 title: "Bring Your Own Devices (BYOD)",
//                 points: [
//                   "Participants must bring laptops, chargers, and accessories.",
//                   "Internet will be provided at the venue.",
//                   "Bring extension cords or power banks if needed.",
//                   "Teams are responsible for their equipment safety.",
//                 ],
//               },
//               {
//                 title: "Workspace & Conduct",
//                 points: [
//                   "Each team will be assigned a workspace.",
//                   "Maintain cleanliness and decorum.",
//                   "Keep noise minimal to respect others.",
//                 ],
//               },
//               {
//                 title: "Submissions",
//                 points: [
//                   "Final submissions must include source code, demo video, and slides.",
//                   "Submit before the deadline mentioned in the agenda.",
//                 ],
//               },
//               {
//                 title: "Judging",
//                 points: [
//                   "Evaluation will be based on innovation, feasibility, and impact.",
//                   "Judges' decisions are final and binding.",
//                 ],
//               },
//               {
//                 title: "Miscellaneous",
//                 points: [
//                   "Food and refreshments will be provided at scheduled times.",
//                   "Participants must remain at the venue unless permitted.",
//                   "Any rule violations may lead to disqualification.",
//                 ],
//               },
//             ].map((reg, i) => (
//               <motion.div
//                 key={i}
//                 variants={fadeUp}
//                 custom={i}
//                 whileHover={{ scale: 1.02 }}
//                 className="bg-gradient-to-br from-[#141414] to-[#1f1f1f] rounded-2xl p-6 border border-gray-800 shadow-[0_0_15px_rgba(0,255,255,0.05)]"
//               >
//                 <h3 className="text-xl font-semibold text-white mb-3">
//                   {reg.title}
//                 </h3>
//                 <ul className="space-y-2 text-gray-400">
//                   {reg.points.map((p, idx) => (
//                     <li key={idx} className="flex items-start">
//                       <span className="text-cyan-400 mr-3 mt-1">•</span>
//                       <span>{p}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// }



"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Rules() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.1 },
    }),
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] font-archivo py-16 px-4 text-gray-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-pixel text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Rules & Regulations
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-white via-gray-300 to-white mx-auto shadow-[0_0_10px_rgba(255,255,255,0.3)] rounded-full"></div>
        </motion.div>

        {/* === SECTION: Event Details === */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.div
            variants={fadeUp}
            custom={0}
            className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] rounded-2xl p-8 border border-gray-800 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <h2 className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800">
              Event Details
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#1a1a1a]/50 p-5 rounded-xl border border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-2">Event Name</h3>
                <p className="text-xl text-white">Code Beyond Limits – Hackathon</p>
              </div>
              
              <div className="bg-[#1a1a1a]/50 p-5 rounded-xl border border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-2">Venue</h3>
                <p className="text-xl text-white">Mini Hall 2, SRMIST, Kattankulathur</p>
              </div>
              
              <div className="bg-[#1a1a1a]/50 p-5 rounded-xl border border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-2">Date</h3>
                <p className="text-xl text-white">October 31 – November 1, 2025</p>
              </div>
              
              <div className="bg-[#1a1a1a]/50 p-5 rounded-xl border border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-2">Time</h3>
                <p className="text-xl text-white">9:00 AM onwards</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-[#1a1a1a] to-[#141414] border border-gray-700 rounded-lg">
              <p className="text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Participants must report before 9:00 AM. Please arrive by 8:30 AM to ensure a smooth start.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* === SECTION: AI Guidelines === */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
          >
            Responsible Use of AI & APIs – Guidelines
          </motion.h2>

          <div className="space-y-8">
            {[
              {
                title: "Permitted Usage",
                text: [
                  "Participants may use AI tools and APIs (e.g., ChatGPT, TensorFlow, MidJourney) to assist in prototyping, analysis, or creative tasks.",
                  "AI is allowed as a supportive tool, but the core idea, coding, and implementation must be developed by the team.",
                ],
              },
              {
                title: "Transparency Requirement",
                text: [
                  "Teams must clearly disclose all AI tools, APIs, and external datasets used.",
                  "A short note describing how AI or APIs contributed to the project is mandatory during submission.",
                ],
              },
              {
                title: "Original Contribution",
                text: [
                  "Over-reliance on AI without meaningful participant input will be penalized.",
                  "Creativity, coding, design, and problem-solving should be primarily driven by the participants.",
                ],
              },
              {
                title: "Judging Consideration",
                text: [
                  "Responsible and transparent AI usage will be viewed positively.",
                  "Judges will consider innovation, impact, feasibility, usability, and alignment with the theme.",
                ],
              },
            ].map((rule, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] rounded-2xl p-6 border border-gray-800 shadow-[0_0_15px_rgba(255,255,255,0.05)] backdrop-blur-md"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-gray-200 to-white text-black font-bold shadow-md">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {rule.title}
                    </h3>
                    {rule.text.map((t, idx) => (
                      <p key={idx} className="text-gray-400 mb-2">
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* === SECTION: Basic Rules === */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
          >
            Basic Rules
          </motion.h2>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] rounded-2xl p-8 border border-gray-800 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <ul className="space-y-4">
              {[
                "Team Size: 2 to 4 members per team.",
                "All submissions must be original and developed during the hackathon period.",
                "Use of pre-built templates, datasets, or code snippets must be mentioned in documentation.",
                "Internet access is permitted for development and research.",
                "Participants must comply with Responsible AI Usage Guidelines.",
                "Teams must present their ideas and demos before the judges.",
                "Judges' decisions are final and binding.",
                "Any form of plagiarism will lead to disqualification.",
                "Maintain professional and respectful behavior.",
                "Participants must follow SRMIST's code of conduct.",
                "Participants must bring their own belongings and equipment.",
              ].map((rule, i) => (
                <li
                  key={i}
                  className="flex items-start hover:text-white transition-colors"
                >
                  <span className="text-white mr-3 mt-1">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

        {/* === SECTION: Judging Criteria === */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
          >
            Judging Criteria Overview
          </motion.h2>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] rounded-2xl p-8 border border-gray-800 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <p className="text-xl text-gray-300 mb-8">
              Projects will be evaluated based on:
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Innovation and creativity",
                "Impact and real-world relevance",
                "Technical feasibility and implementation",
                "Design and usability",
                'Alignment with the theme "Code Beyond Limits"',
                "Responsible use of technology and AI",
              ].map((criteria, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  className="p-5 bg-[#1a1a1a]/70 border border-gray-800 rounded-xl text-white hover:border-white/40 transition-all duration-300"
                >
                  {criteria}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* === SECTION: Regulations === */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl font-bold text-white mb-8 pb-2 border-b border-gray-800"
          >
            Regulations
          </motion.h2>

          <div className="space-y-8">
            {[
              {
                title: "Eligibility",
                points: [
                  "The hackathon is open to students of SRM Institute of Science and Technology.",
                ],
              },
              {
                title: "Team Formation",
                points: [
                  "Teams can consist of 2 to 4 members.",
                  "Inter-departmental teams are allowed.",
                  "Team names must be submitted during registration.",
                ],
              },
              {
                title: "Project Development",
                points: [
                  "Projects must be developed only during the hackathon period.",
                  "Use of AI tools and open-source libraries is allowed with credits.",
                  "Plagiarism or old projects is strictly prohibited.",
                ],
              },
              {
                title: "Bring Your Own Devices (BYOD)",
                points: [
                  "Participants must bring laptops, chargers, and accessories.",
                  "Internet will be provided at the venue.",
                  "Bring extension cords or power banks if needed.",
                  "Teams are responsible for their equipment safety.",
                ],
              },
              {
                title: "Workspace & Conduct",
                points: [
                  "Each team will be assigned a workspace.",
                  "Maintain cleanliness and decorum.",
                  "Keep noise minimal to respect others.",
                ],
              },
              {
                title: "Submissions",
                points: [
                  "Final submissions must include source code, demo video, and slides.",
                  "Submit before the deadline mentioned in the agenda.",
                ],
              },
              {
                title: "Judging",
                points: [
                  "Evaluation will be based on innovation, feasibility, and impact.",
                  "Judges' decisions are final and binding.",
                ],
              },
              {
                title: "Miscellaneous",
                points: [
                  "Food and refreshments will be provided at scheduled times.",
                  "Participants must remain at the venue unless permitted.",
                  "Any rule violations may lead to disqualification.",
                ],
              },
            ].map((reg, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] rounded-2xl p-6 border border-gray-800 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              >
                <h3 className="text-xl font-semibold text-white mb-3">
                  {reg.title}
                </h3>
                <ul className="space-y-2 text-gray-400">
                  {reg.points.map((p, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-white mr-3 mt-1">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}