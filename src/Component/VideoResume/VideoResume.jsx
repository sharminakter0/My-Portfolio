
import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiVideo,
  FiPlay,
  FiUser,
  FiBriefcase,
  FiCode,
  FiTarget,
  FiClock,
  FiMonitor,
} from "react-icons/fi";

import resumeVideo from "../../assets/video-resume.mp4";
import "./VideoResume.css";

const highlights = [
  {
    icon: FiUser,
    title: "Professional Designation",
    description: "Full Stack Web Developer",
  },
  {
    icon: FiBriefcase,
    title: "Development Journey",
    description: "From self-learning to full stack development",
  },
  {
    icon: FiCode,
    title: "Skills & Learning",
    description: "Technical knowledge and practical experience",
  },
  {
    icon: FiTarget,
    title: "Future Aspirations",
    description: "Continuous learning and professional growth",
  },
];

const VideoResume = () => {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();

  const handlePlay = async () => {
    try {
      setError("");
      await videoRef.current.play();
      setStarted(true);
    } catch {
      setError("Unable to play. Please try the video controls.");
      setStarted(true);
    }
  };

  return (
    <section
      id="video-resume"
      className="relative pt-20 overflow-hidden"
    >
      {/* Continuous background effects */}
      <div className="vr-glow vr-glow-one" />
      <div className="vr-glow vr-glow-two" />

      <FiCode className="vr-floating-icon vr-icon-one" />
      <FiVideo className="vr-floating-icon vr-icon-two" />
      <FiMonitor className="vr-floating-icon vr-icon-three" />

      <div className="relative z-10 max-w-7xl w-[92%] mx-auto">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 text-fuchsia-400 mb-3">
            <FiVideo />
            <span className="text-sm uppercase tracking-widest">
              Meet the Developer
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            My <span className="vr-gradient-text">Video Resume</span>
          </h2>

          <div className="vr-heading-line" />

          <p className="text-gray-400 text-sm md:text-base mt-4">
            Get to know the developer behind the code.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 items-center">

          {/* Left side */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="vr-content"
          >
            <span className="text-purple-300 text-xs tracking-widest">
              A LITTLE ABOUT ME
            </span>

            <h3 className="text-2xl md:text-3xl font-semibold text-white mt-3">
              Beyond the
              <span className="block vr-gradient-text">
                Written Resume
              </span>
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed my-5">
              A brief introduction to my professional journey,
              technical expertise, learning experiences and
              future aspirations as a Full Stack Web Developer.
            </p>

            <div className="space-y-3">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <motion.div
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="vr-highlight"
                >
                  <div className="vr-highlight-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-purple-100">
                      {title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side video player */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <div className="vr-player-border">
              <div className="vr-player">

                {/* Player header */}
                <div className="vr-player-header">
                  <div className="flex items-center gap-2">
                    <FiVideo className="text-purple-400" />
                    <span>Introduction.mp4</span>
                  </div>

                  <span className="vr-hd-label">Video Resume</span>
                </div>

                {/* Video */}
                <div className="vr-video-container">
                  <video
                    ref={videoRef}
                    src={resumeVideo}
                    controls={started}
                    playsInline
                    preload="metadata"
                    onPlay={() => setStarted(true)}
                    onError={() =>
                      setError("Video could not be loaded.")
                    }
                    className="vr-video"
                    aria-label="My professional video resume"
                  >
                    Your browser does not support video playback.
                  </video>

                  {!started && (
                    <div className="vr-play-overlay">
                      <button
                        type="button"
                        onClick={handlePlay}
                        className="vr-play-button"
                        aria-label="Play video resume"
                      >
                        <FiPlay size={28} />
                      </button>

                      <p className="text-white text-sm font-medium mt-5">
                        Watch My Introduction
                      </p>

                      <span className="text-purple-200 text-xs mt-2">
                        1 minute 48 seconds
                      </span>
                    </div>
                  )}
                </div>

                {error && (
                  <p role="alert" className="text-red-300 text-xs p-3">
                    {error}
                  </p>
                )}

                {/* Player footer */}
                <div className="vr-player-footer">
                  <span className="flex items-center gap-2">
                    <FiClock className="text-purple-400" />
                    1 min 48 sec
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="vr-status-dot" />
                    Professional Introduction
                  </span>
                </div>
              </div>
            </div>

            <p className="text-center text-gray-500 text-xs mt-5">
              A short introduction. A continuous journey of learning.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoResume;
