"use client";

import React from "react";
import ElectricBorder from "@/components/ElectricBorder";

export default function About() {
  return (
    <div className="min-h-screen -mt-30 md:mt-0 bg-[#0c0c0c] py-16 pb-36 font-archivo px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <ElectricBorder
          color="#e0e0e0"
          speed={0.5}
          chaos={0.9}
          thickness={2}
          style={{ borderRadius: 24 }}
        >
          <div className="bg-[#1a1a1a] p-12 md:p-16 rounded-[22px]">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-5xl font-archivo md:text-6xl font-bold text-white mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                About the Event
              </h1>
              <div className="w-32 h-1 bg-gradient-to-r from-gray-600 via-gray-400 to-gray-600 mx-auto shadow-[0_0_10px_rgba(255,255,255,0.2)]"></div>
            </div>
            
            {/* Event Description */}
            <div className="mb-16">
              <p className="text-2xl md:text-3xl text-gray-300 mb-6 leading-relaxed font-light text-center drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                Innovation begins where ordinary thinking ends.
              </p>
              <p className="text-gray-400 leading-relaxed text-lg text-center max-w-3xl mx-auto">
                Code Beyond Limits challenges students to uncover problems that are often overlooked and create solutions that are unconventional, meaningful, and impactful. Participants are encouraged to think differently, push boundaries, and design technology that goes beyond common solutions.
              </p>
            </div>
            
            {/* Organizers Section */}
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                Organized By
              </h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-center justify-center">
                  <div className="text-2xl text-gray-300 font-semibold">
                    Directorate of Alumni Affairs
                  </div>
                </div>
                
                <div className="text-gray-500 text-lg">in collaboration with</div>
                
                <div className="text-gray-300 font-semibold text-lg max-w-md mx-auto">
                  <p className="text-2xl text-gray-300 font-semibold">Department of Computer Applications</p>
                  <br /><br />
                  <p>SRM Institute of Science and Technology, Kattankulathur</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-8 border border-gray-800">
                <p className="text-gray-400 leading-relaxed text-lg drop-shadow-[0_0_5px_rgba(255,255,255,0.1)]">
                  Together, they aim to foster innovation, creativity, and technical excellence among students by providing a platform to explore real-world challenges, collaborate effectively, and showcase their potential through technology and problem-solving.
                </p>
              </div>
            </div>
            
          </div>
        </ElectricBorder>
      </div>
    </div>
  );
}