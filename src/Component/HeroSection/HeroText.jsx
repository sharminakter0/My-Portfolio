
import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import HeroSocialIcon from "./HeroSocialIcon";
import { FiDownload } from "react-icons/fi";
const roles = [
  "Full Stack Developer",
  "Building Scalable Web Applications",
  "Crafting Digital Experiences",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HeroText = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-start text-left"
    >

      {/* Main Heading */}
      <Motion.h1
        variants={itemVariants}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]"
      >
        Hi, I'm{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-purple-400 to-purple-600">
          Sharmin Akter
        </span>
      </Motion.h1>

      {/* Smooth Animated Role */}
      <Motion.div
        variants={itemVariants}
        className="mt-2 min-h-[2.5rem] flex items-center overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <Motion.h2
            key={roleIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-md sm:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-300 via-purple-400 to-blue-300"
          >
            {roles[roleIndex]}
          </Motion.h2>
        </AnimatePresence>
      </Motion.div>

      {/* Professional Description */}
      <Motion.p
        variants={itemVariants}
        className="mt-3 max-w-2xl text-sm sm:text-md leading-relaxed text-slate-300/90"
      >
        I'm a passionate Full Stack Developer focused on building modern,
        responsive, and scalable web applications. I enjoy transforming ideas
        into functional digital experiences through clean code, intuitive UI,
        and efficient backend solutions.
      </Motion.p>

      {/* Social Icons */}
      <Motion.div variants={itemVariants} className="mt-5">
        <HeroSocialIcon />
      </Motion.div>

      {/* Action Buttons */}
      <Motion.div
        variants={itemVariants}
        className="mt-6 flex flex-wrap items-center gap-4"
      >
       <a
  href="/Sharmin Resume.pdf"
  download="Sharmin_Akter_Resume.pdf"
  className="inline-flex items-center gap-2 rounded-xl px-4 md:px-6 py-2 md:py-2 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-purple-600/25 hover:shadow-fuchsia-500/40 hover:brightness-110 active:scale-[0.98] transition-all duration-200"
>
  Download Resume
  <FiDownload className="text-lg" />
</a>

        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-xl px-4 md:px-6 py-2 md:py-2 bg-white/[0.04] hover:bg-white/[0.08] text-slate-100 border border-white/15 hover:border-fuchsia-400/40 font-medium text-sm sm:text-base backdrop-blur-md transition-all duration-200"
        >
          View Projects
        </a>
      </Motion.div>

    </Motion.div>
  );
};

export default HeroText;
