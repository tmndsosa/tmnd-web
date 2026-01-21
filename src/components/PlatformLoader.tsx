"use client";

import React from "react";
import { motion } from "framer-motion";

const PlatformLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00020E]">
      <div className="relative flex items-center justify-center">
        {/* Outer Gear */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            className="w-24 h-24 md:w-32 md:h-32"
          >
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#114084"
              strokeWidth="3"
              opacity="0.3"
            />
            {/* Gear teeth */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 360) / 12;
              const rad = (angle * Math.PI) / 180;
              const x1 = 60 + 50 * Math.cos(rad);
              const y1 = 60 + 50 * Math.sin(rad);
              const x2 = 60 + 45 * Math.cos(rad);
              const y2 = 60 + 45 * Math.sin(rad);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#114084"
                  strokeWidth="3"
                />
              );
            })}
            <circle cx="60" cy="60" r="20" fill="#114084" opacity="0.2" />
          </svg>
        </motion.div>

        {/* Inner Gear - Counter Rotating */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            className="w-16 h-16 md:w-20 md:h-20"
          >
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="#114084"
              strokeWidth="2.5"
              opacity="0.5"
            />
            {/* Inner gear teeth */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * 360) / 8;
              const rad = (angle * Math.PI) / 180;
              const x1 = 40 + 30 * Math.cos(rad);
              const y1 = 40 + 30 * Math.sin(rad);
              const x2 = 40 + 25 * Math.cos(rad);
              const y2 = 40 + 25 * Math.sin(rad);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#114084"
                  strokeWidth="2.5"
                />
              );
            })}
            <circle cx="40" cy="40" r="12" fill="#114084" opacity="0.3" />
          </svg>
        </motion.div>

        {/* Center Wrench Icon */}
        <motion.div
          animate={{
            rotate: [0, 15, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute z-10"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            className="w-8 h-8 md:w-10 md:h-10"
          >
            <path
              d="M22.7 19.5L18.5 15.3L20.6 13.2C21.2 12.6 21.2 11.7 20.6 11.1L12.9 3.4C12.3 2.8 11.4 2.8 10.8 3.4L8.7 5.5L4.5 1.3C3.9 0.7 2.9 0.7 2.3 1.3L1.3 2.3C0.7 2.9 0.7 3.9 1.3 4.5L5.5 8.7L3.4 10.8C2.8 11.4 2.8 12.3 3.4 12.9L11.1 20.6C11.7 21.2 12.6 21.2 13.2 20.6L15.3 18.5L19.5 22.7C20.1 23.3 21.1 23.3 21.7 22.7L22.7 21.7C23.3 21.1 23.3 20.1 22.7 19.5Z"
              fill="#114084"
              stroke="#114084"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Pulsing Rings */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-32 h-32 md:w-40 md:h-40 border-2 border-primary rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute w-32 h-32 md:w-40 md:h-40 border-2 border-primary rounded-full"
        />
      </div>
    </div>
  );
};

export default PlatformLoader;
