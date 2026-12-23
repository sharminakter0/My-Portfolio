import React from "react";
import image from "../../assets/WhatsApp_Image_2025-08-08_at_1.46.06_PM-removebg-preview.png";
import { motion as Motion } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";

import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaBookOpen,
  FaMountain,
  FaCompass,
  FaLightbulb,
} from "react-icons/fa";

import "./About.css";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const About = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto w-[92%] ">
      {/* Section Heading */}
      <Motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-center mb-13"
      >
        <div className="flex items-center justify-center gap-2 text-fuchsia-400 mb-3">
          <FaUserCircle />
          <span className="text-sm tracking-widest uppercase">Who I Am</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]">
            About Me
          </h2>

        <div className="w-25 h-1 rounded-full bg-gradient-to-r from-[#c037f2] to-[#cf2a8d] mx-auto mb-6" />

        <p className="text-gray-400">
          Curious by nature, creative by passion, developer by choice.
        </p>
      </Motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr_1fr] items-center gap-8 lg:gap-6">
        {/* Left Card */}
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true, amount: 0.15 }}
          className="about-glass-card order-2 lg:order-1 h-full p-6 rounded-2xl"
        >
          {/* Background Icons */}
          <div className="about-card-icons" aria-hidden="true">
            <FaCode className="about-bg-icon icon-one" />
            <FaLaptopCode className="about-bg-icon icon-two" />
            <FaDatabase className="about-bg-icon icon-three" />
          </div>

          {/* Card Heading */}
          <h3 className="about-card-heading text-xl font-semibold mb-4">
            <span className="about-heading-icon">
              <FaLaptopCode />
            </span>
            My Journey & Passion
          </h3>

          {/* Card Description */}
          <p className="text-gray-300 text-sm leading-relaxed">
            Hello! I'm Sharmin Akter, a passionate Full Stack Developer and
            Computer Science and Engineering student at the University of Global
            Village. My programming journey began with a curiosity about how
            websites work, which gradually grew into a passion for building
            meaningful digital experiences.
          </p>

          <p className="text-gray-300 text-sm leading-relaxed pt-4">
            I enjoy developing responsive interfaces, building REST APIs,
            working with databases, and solving real-world problems. I believe
            in writing clean, maintainable code and creating applications that
            are both functional and user-friendly.
          </p>
        </Motion.div>

        {/* Center Image */}
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.25 }}
          viewport={{ once: true, amount: 0.2 }}
          className="order-1 lg:order-2 flex justify-center items-center"
        >
          <div className="about-image-wrapper">
            <div className="about-image-glow" />

            <div className="about-image-ring" />

            <div className="about-image-frame">
              <img
                src={image}
                alt="About me"
                loading="lazy"
                className="about-profile-image"
              />
            </div>
          </div>
        </Motion.div>

        {/* Right Card */}
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true, amount: 0.15 }}
          className="about-glass-card order-3 h-full p-6 rounded-2xl flex flex-col"
        >
          {/* Background Icons */}
          <div className="about-card-icons" aria-hidden="true">
            <FaMountain className="about-bg-icon icon-one" />
            <FaBookOpen className="about-bg-icon icon-two" />
            <FaCompass className="about-bg-icon icon-three" />
          </div>

          {/* Card Heading */}
          <h3 className="about-card-heading text-xl font-semibold mb-4">
            <span className="about-heading-icon">
              <FaLightbulb />
            </span>
            Beyond the Code
          </h3>

          {/* Card Description */}
          <p className="text-gray-300 text-sm leading-relaxed">
            I am a curious, creative, and dedicated person who enjoys continuous
            learning, collaboration, and exploring new ideas. I believe every
            challenge is an opportunity to grow and improve.
          </p>

          <p className="text-gray-300 text-sm leading-relaxed pt-4">
            Outside programming, I enjoy hiking, discovering new places, and
            finding inspiration in everyday experiences. I also enjoy connecting
            with developer communities and sharing knowledge with others. My
            goal is to create technology that makes a meaningful difference.
          </p>

          {/* Animated Buttons */}
          <div className="flex flex-wrap gap-3 pt-6 mt-auto">
            <Motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-purple-600/20"
            >
              Let's Collaborate
            </Motion.a>

            <Motion.a
              href="#projects"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.65 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="px-4 py-2.5 rounded-lg border border-purple-400/40 bg-white/5 hover:bg-purple-500/10 text-white text-sm font-semibold transition-colors"
            >
              View Projects
            </Motion.a>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
