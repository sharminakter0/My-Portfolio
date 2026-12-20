
import React from "react";
import { motion as Motion } from "framer-motion";

import { FaReact, FaNodeJs } from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiPrisma,
  SiGit,
} from "react-icons/si";

const technologies = [
  // Left Side - More Icons
  { Icon: FaReact, top: "15%", left: "5%", size: 28 },
  { Icon: SiNextdotjs, top: "28%", left: "16%", size: 26 },
  { Icon: SiTypescript, top: "48%", left: "10%", size: 25 },
  { Icon: FaNodeJs, top: "72%", left: "14%", size: 29 },
  { Icon: SiMongodb, top: "88%", left: "6%", size: 26 },
  { Icon: SiJavascript, top: "18%", left: "38%", size: 25 },
  { Icon: SiTailwindcss, top: "62%", left: "35%", size: 27 },
  { Icon: SiRedux, top: "85%", left: "36%", size: 25 },
  { Icon: SiExpress, top: "38%", left: "25%", size: 27 },
  { Icon: SiGit, top: "50%", left: "58%", size: 24 },
  { Icon: SiPrisma, top: "78%", left: "54%", size: 25 },
  { Icon: SiPostgresql, top: "55%", left: "18%", size: 26 },

  // Right Side - Fewer Icons
  { Icon: SiNextdotjs, top: "12%", left: "83%", size: 26 },
  { Icon: FaNodeJs, top: "72%", left: "91%", size: 28 },
  { Icon: SiMongodb, top: "45%", left: "95%", size: 26 },
  { Icon: SiExpress, top: "35%", left: "58%", size: 27 },
];

const HeroTechBackground = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {technologies.map(({ Icon, top, left, size }, index) => (
        <Motion.div
          key={index}
          className="absolute text-purple-300"
          style={{
            top,
            left,
            opacity: 0.12,
            filter: "drop-shadow(0 0 7px rgba(168,85,247,0.35))",
          }}
          animate={{
            x: [0, 10, -8, 0],
            y: [0, -15, 10, 0],
            opacity: [0.06, 0.17, 0.10, 0.06],
          }}
          transition={{
            duration: 18 + (index % 7) * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.4,
          }}
        >
          {React.createElement(Icon, { size })}
        </Motion.div>
      ))}
    </div>
  );
};

export default HeroTechBackground;
