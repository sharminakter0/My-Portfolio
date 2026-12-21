import React from "react";
import {
  FaCalendarAlt,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaCheckCircle,
  FaBriefcase,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";

import experienceImage from "../../assets/experience.png";
import "./Experience.css";

const technologies = [
  {
    name: "React.js",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "Redux",
    icon: SiRedux,
    color: "#A78BFA",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
];

const responsibilities = [
  "Developed responsive and user-friendly web applications.",
  "Built modern frontend interfaces using React.js and Next.js.",
  "Managed application state efficiently using Redux.",
  "Collaborated with designers and backend developers.",
  "Improved website usability and frontend performance.",
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="pt-5 md:pt-15 scroll-mt-20"
    >
      <div className="max-w-7xl md:w-[93%] w-[90%]  mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="text-purple-400 uppercase tracking-[4px] text-xs font-semibold mb-3">
            Career Journey
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-white">Work </span>

            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="text-gray-400 text-sm md:text-base mt-4">
            Turning knowledge into real-world digital solutions.
          </p>

          <div className="experience-heading-line" />

        </div>

        {/* Main Layout */}
        <div className="experience-layout">

          {/* Left Side */}
          <div className="experience-visual">

            <div className="experience-image-wrapper">

              <div className="experience-glow" />

              <img
                src={experienceImage}
                alt="Female developer working on a laptop"
                className="experience-image"
                loading="lazy"
                decoding="async"
              />

            </div>

            {/* Experience Duration */}
            <div className="experience-duration">

              <span className="experience-number">
                7+
              </span>

              <div>
                <h3 className="text-white text-lg font-semibold">
                  Months
                </h3>

                <p className="text-gray-400 text-xs">
                  Professional Experience
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="experience-content">

            <div className="experience-label">
              <span className="experience-label-dot" />
              Professional Journey
            </div>

            {/* Job Information */}
            <div className="flex items-start gap-4 mt-5">

              <div className="experience-briefcase">
                <FaBriefcase />
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  Frontend Developer
                </h3>

                <h4 className="text-purple-400 font-medium text-base md:text-lg mt-2">
                  Digital Fighters and Company
                </h4>

                <div className="flex items-center gap-2 text-gray-400 text-sm mt-3">
                  <FaCalendarAlt className="text-purple-400" />

                  <span>
                    Nov 10, 2025 – Jun 30, 2026
                  </span>
                </div>
              </div>

            </div>

            <div className="experience-horizontal-line" />

            {/* Responsibilities */}
            <h4 className="text-white text-lg font-semibold mb-4">
              Roles & Responsibilities
            </h4>

            <ul className="space-y-3">

              {responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-300 text-sm md:text-[15px] leading-relaxed"
                >
                  <FaCheckCircle className="text-purple-400 mt-1 shrink-0" />

                  <span>{item}</span>
                </li>
              ))}

            </ul>

            <div className="experience-horizontal-line" />

            {/* Technologies */}
            <h4 className="text-white text-lg font-semibold mb-5">
              Technologies Used
            </h4>

            <div className="experience-tech-list">

              {technologies.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={tech.name}
                    className="experience-tech-item"
                  >
                    <div
                      className="experience-tech-icon"
                      style={{ color: tech.color }}
                    >
                      <Icon />
                    </div>

                    <span className="text-gray-400 text-[10px]">
                      {tech.name}
                    </span>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;