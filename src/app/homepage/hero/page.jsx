"use client";

import React, { useState, useEffect } from "react";
import CurvedLoop from "@/components/CurvedLoop";
import Shuffle from "@/components/Shuffle";
import LightRays from "@/components/lightrays";

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Current time in IST
      const now = new Date();
      const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
      const istNow = new Date(istString);

      // Target time = tomorrow 10 AM IST + 1.5 hours
      const target = new Date(istNow);
      target.setDate(target.getDate());
      target.setHours(10, 0, 0, 0);
      
      // Add 1.5 hours (1 hour + 30 minutes)
      target.setHours(target.getHours() + 1);
      target.setMinutes(target.getMinutes());

      const diff = target.getTime() - istNow.getTime();

      if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };

      const totalSeconds = Math.floor(diff / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative -mt-14 md:mt-0 flex flex-col items-center justify-center min-h-screen px-6 py-23 overflow-hidden text-center bg-[#0c0c0c] text-white">
      
      <div className="absolute inset-0 z-5">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>

      <div className="z-20 mb-10 md:mb-14">
        <Shuffle
          text="Beyond Hack 2025"
          shuffleDirection="right"
          duration={2}
          animationMode="evenodd"
          shuffleTimes={2}
          loop={true}
          ease="power3.out"
          stagger={0.03}
          triggerOnce={true}
          triggerOnHover={true}
          className="text-white font-pixel text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-relaxed"
        />
      </div>
      
      <h1 className="text-3xl font-archivo font-semibold md:text-4xl text-white mb-6">
        <span className="text-white">A </span>
        <span className="text-white-300">National Level</span>
        <span className="text-white"> 24-Hour Hackathon</span>
      </h1>

      {/* Countdown Timer */}
      <div className="z-20 mb-8">
        <div className="flex items-center justify-center space-x-4 md:space-x-6 font-mono">
          {["hours", "minutes", "seconds"].map((unit, i) => (
            <React.Fragment key={unit}>
              <div className="flex flex-col items-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 md:px-5 md:py-4 border border-white/20">
                  <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                    {timeLeft[unit].toString().padStart(2, "0")}
                  </span>
                </div>
                <span className="text-xs md:text-sm text-white/70 mt-2">{unit.toUpperCase()}</span>
              </div>
              {i < 2 && (
                <div className="flex flex-col items-center justify-center h-16">
                  <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1">:</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="absolute top-[75%] lg:top-[65%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-8xl opacity-30 z-0">
        <CurvedLoop
          marqueeText="Code ✦ Beyond ✦ Limits ✦ Code ✦ Beyond ✦ Limits ✦ Code ✦ Beyond ✦ Limits ✦ Code ✦ Beyond ✦ Limits ✦"
          speed={1.5}
          curveAmount={300}
          direction="left"
          interactive={false}
          className="!fill-white !text-4xl md:!text-5xl"
        />
      </div>

      <div className="z-20 h-20 md:h-20"></div>
    </div>
  );
}