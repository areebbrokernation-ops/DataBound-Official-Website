"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AdamMascotProps {
  className?: string;
  size?: number;
}

// ── Animation cycle: 4.5s ──
// 0.00–0.12  Idle (blink)
// 0.12–0.20  Anticipation crouch
// 0.20–0.28  Launch upward
// 0.28–0.56  Airtime (wave + happy face)
// 0.56–0.66  Descend
// 0.66–0.76  Land + bounce settle
// 0.76–1.00  Idle (second blink)

const CYCLE = 4.5;

// ── Body: jump with squash/stretch + subtle lean ──
const bodyTimes =  [0, 0.08, 0.12, 0.20, 0.26, 0.42, 0.56, 0.64, 0.72, 1.0];
const bodyY =      [0, 0,     0,    6,   -28,  -25,  -25,   -5,   3,    0  ];
const bodyScaleY = [1, 1,     1,    0.92, 1.07, 1.01, 1.01,  0.93, 1.03, 1  ];
const bodyScaleX = [1, 1,     1,    1.06, 0.95, 1.00, 1.00,  1.05, 0.98, 1  ];
const bodyRotate = [0, 0,     0,    0,   -2,   -2.5, -2.5,  -1,    0.5,  0  ];

// ── Forearm wave: synced to airtime ──
const waveTimes =  [0, 0.20, 0.28, 0.34, 0.40, 0.46, 0.52, 0.58, 0.64, 1.0];
const waveRotate = [0, 0,    30,   -25,  30,   -22,  20,    0,    0,    0  ];

// ── Eyes: blink in idle + happy squint during airtime ──
const eyeTimes =  [0, 0.05, 0.08, 0.20, 0.28, 0.54, 0.62, 0.82, 0.86, 1.0];
const eyeScaleY = [1, 0.05, 1,    1,    0.2,  0.2,  1,    0.05, 1,    1  ];

// ── Mouth: morph neutral → happy during airtime ──
const mouthNeutral = "M78 130 Q90 143 108 138 Q116 136 122 130";
const mouthHappy = "M74 124 Q92 154 108 148 Q118 142 126 124";
const mouthTimes = [0, 0.20, 0.28, 0.54, 0.62, 1.0];
const mouthD = [
  mouthNeutral,
  mouthNeutral,
  mouthHappy,
  mouthHappy,
  mouthNeutral,
  mouthNeutral,
];

// ── Antenna: springy follow-through (relative to body) ──
const antTimes =  [0, 0.12, 0.20, 0.26, 0.34, 0.56, 0.64, 0.72, 1.0];
const antY =      [0, 0,    3,   -8,    4,    3,    6,   -2,    0  ];
const antRotate = [0, 0,    2,   -6,    4,   -3,    5,   -1,    0  ];

export function AdamMascot({ className, size = 180 }: AdamMascotProps) {
  const [reduced, setReduced] = useState(false);
  const hasChecked = useRef(false);

  useEffect(() => {
    if (!hasChecked.current) {
      hasChecked.current = true;
      setReduced(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }
  }, []);

  const sharedTransition = (times: number[]) => ({
    duration: CYCLE,
    repeat: Infinity,
    times,
    ease: "easeInOut" as const,
  });

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 1.2,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      style={{ position: "relative" }}
    >
      {/* Ground shadow — stays put while robot jumps */}
      <motion.div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
        }}
        animate={
          reduced
            ? {}
            : {
                scaleX: [1, 1, 1, 0.85, 0.6, 0.6, 0.6, 0.85, 1.1, 1],
                opacity: [
                  0.12, 0.12, 0.12, 0.08, 0.03, 0.03, 0.03, 0.08, 0.16,
                  0.12,
                ],
              }
        }
        transition={reduced ? {} : sharedTransition(bodyTimes)}
      >
        <div
          style={{
            width: 80,
            height: 10,
            borderRadius: 9999,
            background: "rgba(99,102,241,0.3)",
            filter: "blur(4px)",
          }}
        />
      </motion.div>

      {/* Robot body — jump + squash/stretch + lean */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 240"
        fill="none"
        width={size}
        height={size * 1.2}
        style={{ transformOrigin: "50% 95%" }}
        animate={
          reduced
            ? {}
            : {
                y: bodyY,
                scaleY: bodyScaleY,
                scaleX: bodyScaleX,
                rotate: bodyRotate,
              }
        }
        transition={reduced ? {} : sharedTransition(bodyTimes)}
      >
        {/* ── Antenna: springy follow-through ── */}
        <motion.g
          animate={
            reduced ? {} : { y: antY, rotate: antRotate }
          }
          transition={reduced ? {} : sharedTransition(antTimes)}
          style={{
            transformOrigin: "100px 48px",
            transformBox: "view-box" as React.CSSProperties["transformBox"],
          }}
        >
          <line
            x1="100"
            y1="28"
            x2="100"
            y2="48"
            stroke="#6366F1"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle
            cx="100"
            cy="20"
            r="9"
            stroke="#6366F1"
            strokeWidth="4.5"
            fill="none"
          />
        </motion.g>

        {/* ── Left arm: ENTIRE arm waves from shoulder (38,118) ── */}
        <motion.g
          animate={reduced ? {} : { rotate: waveRotate }}
          transition={reduced ? {} : sharedTransition(waveTimes)}
          style={{
            transformOrigin: "38px 118px",
            transformBox:
              "view-box" as React.CSSProperties["transformBox"],
          }}
        >
          {/* Upper arm: shoulder (38,118) → elbow (22,95) */}
          <line
            x1="38"
            y1="118"
            x2="22"
            y2="95"
            stroke="#6366F1"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Forearm: elbow (22,95) → wrist (28,72) */}
          <line
            x1="22"
            y1="95"
            x2="28"
            y2="72"
            stroke="#6366F1"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Hand/fist */}
          <rect
            x="20"
            y="60"
            width="16"
            height="14"
            rx="5"
            fill="#6366F1"
          />
        </motion.g>

        {/* ── Right arm: static ── */}
        <g>
          <line
            x1="162"
            y1="118"
            x2="176"
            y2="138"
            stroke="#6366F1"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="176"
            y1="138"
            x2="170"
            y2="155"
            stroke="#6366F1"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect
            x="162"
            y="150"
            width="18"
            height="16"
            rx="5"
            fill="#6366F1"
          />
        </g>

        {/* ── Legs ── */}
        <line
          x1="78"
          y1="180"
          x2="72"
          y2="210"
          stroke="#6366F1"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="60" y="210" width="24" height="12" rx="4" fill="#6366F1" />
        <line
          x1="122"
          y1="180"
          x2="128"
          y2="210"
          stroke="#6366F1"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="116" y="210" width="24" height="12" rx="4" fill="#6366F1" />

        {/* ── Body ── */}
        <rect
          x="72"
          y="155"
          width="56"
          height="30"
          rx="12"
          fill="#B8A4FF"
          stroke="#6B4FCF"
          strokeWidth="3.5"
        />

        {/* ── Head ── */}
        <rect
          x="40"
          y="45"
          width="120"
          height="115"
          rx="32"
          fill="#B8A4FF"
          stroke="#6B4FCF"
          strokeWidth="4"
        />
        <rect
          x="54"
          y="58"
          width="92"
          height="88"
          rx="24"
          fill="#C4B5FF"
          opacity="0.55"
        />

        {/* Highlight reflections */}
        <rect
          x="72"
          y="62"
          width="6"
          height="18"
          rx="3"
          fill="#D8CFFF"
          opacity="0.7"
        />
        <rect
          x="84"
          y="66"
          width="5"
          height="12"
          rx="2.5"
          fill="#D8CFFF"
          opacity="0.5"
        />

        {/* ── Eyes: blink + happy squint ── */}
        {/* Left eye */}
        <motion.g
          animate={reduced ? {} : { scaleY: eyeScaleY }}
          transition={reduced ? {} : sharedTransition(eyeTimes)}
          style={{
            transformOrigin: "77px 106px",
            transformBox:
              "view-box" as React.CSSProperties["transformBox"],
          }}
        >
          <rect
            x="72"
            y="95"
            width="10"
            height="22"
            rx="5"
            fill="#2D2645"
            transform="rotate(5 77 106)"
          />
        </motion.g>

        {/* Right eye */}
        <motion.g
          animate={reduced ? {} : { scaleY: eyeScaleY }}
          transition={reduced ? {} : sharedTransition(eyeTimes)}
          style={{
            transformOrigin: "123px 106px",
            transformBox:
              "view-box" as React.CSSProperties["transformBox"],
          }}
        >
          <rect
            x="118"
            y="95"
            width="10"
            height="22"
            rx="5"
            fill="#2D2645"
            transform="rotate(-5 123 106)"
          />
        </motion.g>

        {/* ── Mouth: morph between expressions ── */}
        <motion.path
          animate={reduced ? {} : { d: mouthD }}
          transition={reduced ? {} : sharedTransition(mouthTimes)}
          stroke="#2D2645"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          d={mouthNeutral}
        />
      </motion.svg>
    </motion.div>
  );
}
