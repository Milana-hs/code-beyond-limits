"use client";

import React from "react";
import { motion } from "framer-motion";

const SectionHeader = ({ title }) => (
  <div className="text-center mb-10">
    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
      {title}
    </h1>
    <div className="w-24 h-[3px] mx-auto bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 rounded-full shadow-[0_0_15px_rgba(0,255,255,0.4)]" />
  </div>
);

const RuleCard = ({ index, title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.03 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="relative bg-gradient-to-br from-[#141414]/80 to-[#1e1e1e]/80 
               border border-gray-800/70 rounded-2xl p-6 
               shadow-[0_0_25px_rgba(0,255,255,0.08)] 
               backdrop-blur-md hover:shadow-[0_0_35px_rgba(0,255,255,0.15)] 
               cursor-default"
  >
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-black font-bold text-lg shadow-md">
        {index}
      </div>
      <div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <div className="text-gray-400 leading-relaxed">{children}</div>
      </div>
    </div>
  </motion.div>
);

export default function Rules() {
  return (
    <div className="min-h-screen bg-[#0c0c0c] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Rules & Regulations
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ensure a fair, transparent, and innovation-driven environment for all participants.
          </p>
        </motion.div>

        {/* AI Guidelines */}
        <SectionHeader title="Responsible Use of AI & APIs" />
        <div className="grid gap-6">
          <RuleCard index="1" title="Permitted Usage">
            Participants may use AI tools (e.g., ChatGPT, TensorFlow, MidJourney)
            to assist in prototyping or creative tasks. However, the core idea and
            implementation must be team-driven.
          </RuleCard>

          <RuleCard index="2" title="Transparency Requirement">
            Teams must disclose all AI tools, APIs, and datasets used, including a
            short note in their final submission explaining how AI contributed.
          </RuleCard>

          <RuleCard index="3" title="Original Contribution">
            Over-reliance on AI without meaningful input will be penalized. Judges
            will prioritize originality and team-driven creativity.
          </RuleCard>

          <RuleCard index="4" title="Judging Consideration">
            Responsible and transparent AI usage earns credit. Innovation,
            feasibility, and alignment with the hackathon theme will influence scoring.
          </RuleCard>
        </div>

        {/* Divider */}
        <div className="my-20 border-t border-gray-800/70"></div>

        {/* Basic Rules */}
        <SectionHeader title="Basic Rules" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Team Size: 2 to 4 members per team.",
            "All submissions must be original and created during the hackathon.",
            "Use of external code or datasets must be disclosed.",
            "Internet access is permitted for development and research.",
            "Comply with Responsible AI Usage Guidelines.",
            "Judges' decisions are final and binding.",
            "Any form of plagiarism leads to disqualification.",
            "Maintain professionalism and respect at all times.",
          ].map((rule, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 bg-[#151515]/70 border border-gray-800/50 rounded-xl text-gray-400 hover:text-white hover:border-cyan-400/40 transition-colors duration-300"
            >
              <span className="text-teal-400 mr-2">•</span>
              {rule}
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-20 border-t border-gray-800/70"></div>

        {/* Judging Criteria */}
        <SectionHeader title="Judging Criteria" />
        <div className="grid gap-6 md:grid-cols-2">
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
              whileHover={{ scale: 1.05 }}
              className="p-5 bg-gradient-to-br from-[#111]/80 to-[#1a1a1a]/80 rounded-xl border border-gray-800/70 hover:border-cyan-400/40 transition-all duration-300 text-white"
            >
              <h3 className="font-medium text-lg">{criteria}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
