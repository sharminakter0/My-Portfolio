
import React from "react";
import { FaBriefcase, FaCalendarAlt, FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import "./Experience.css";

const technologies = [
  { name: "React.js", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Redux", icon: SiRedux, color: "#A78BFA" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 px-4 scroll-mt-20">
      {/* Section Heading */}
      <div className="text-center mb-10">
        <p className="text-purple-400 text-xs tracking-[3px] uppercase mb-2">
          Professional Journey
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Work <span className="text-purple-400">Experience</span>
        </h2>

        <div className="w-14 h-1 bg-purple-500 rounded-full mx-auto mt-4" />
      </div>

      {/* Experience Timeline */}
      <div className="max-w-3xl mx-auto relative pl-10 md:pl-14">

        <div className="experience-line" />

        <div className="experience-icon">
          <FaBriefcase />
        </div>

        {/* Experience Card */}
        <div className="experience-card p-5 md:p-6">

          <h3 className="text-xl md:text-2xl font-semibold text-white">
            Frontend Developer
          </h3>

          <h4 className="text-purple-400 font-medium mt-1">
            Digital Fighters and Company
          </h4>

          {/* Duration */}
          <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm mt-3">
            <FaCalendarAlt className="text-purple-400 shrink-0" />
            <span>Nov 10, 2025 – Jun 30, 2026</span>
          </div>

          <div className="border-t border-purple-500/15 my-4" />

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed">
            Developed responsive and user-friendly web applications
            using React.js, Next.js, and Redux. Collaborated with
            designers and backend developers to deliver modern,
            efficient, and seamless digital experiences.
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mt-5">
            {technologies.map(({ name, icon: Icon, color }) => (
              <div key={name} className="experience-tech">
                <Icon style={{ color }} className="text-sm" />
                <span>{name}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
