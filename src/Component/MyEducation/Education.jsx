import React, { useEffect, useRef, useState } from "react";
import {
  motion as Motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import {
  FaUniversity,
  FaGraduationCap,
  FaBookOpen,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCode,
  FaDatabase,
  FaLaptopCode,
  FaCheckCircle,
  FaAward,
} from "react-icons/fa";

import educationImage from "../../assets/education.jpeg";
import "./Education.css";

const courses = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Software Engineering",
  "Computer Networking",
  "Web Development",
  "Object-Oriented Programming",
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// CGPA Count Up Animation
const CGPACounter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setCount(3.09);
      return;
    }

    let frame;
    let startTime;

    const duration = 1800;
    const target = 3.09;

    const animate = (time) => {
      if (startTime === undefined) startTime = time;

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(target * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion]);

  return (
    <span ref={ref}>
      {count.toFixed(2)}
    </span>
  );
};

const Education = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="">
      <div className="mx-w-7xl md:w-[93%] w-[90%] mx-auto">

        {/* Section Heading */}
        <Motion.div
          variants={fadeUp}
          initial={reduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]">
            Education
          </h1>

          <div className="w-25 h-1 rounded-full bg-gradient-to-r from-[#c037f2] to-[#cf2a8d] mx-auto mb-6" />

          <p className="text-gray-400">
            A journey of learning, growth and achievement.
          </p>
        </Motion.div>

        {/* Main Layout */}
        <div className="edu-showcase">

          {/* Background Icons */}
          <div className="edu-background" aria-hidden="true">
            <FaGraduationCap className="edu-decoration edu-decoration-1" />
            <FaBookOpen className="edu-decoration edu-decoration-2" />
            <FaCode className="edu-decoration edu-decoration-3" />
            <FaDatabase className="edu-decoration edu-decoration-4" />
            <FaLaptopCode className="edu-decoration edu-decoration-5" />
          </div>

          {/* Left Side */}
          <div className="edu-left">

            {/* Academic Session */}
            <Motion.div
              variants={fadeUp}
              initial={reduceMotion ? "visible" : "hidden"}
              whileInView="visible"
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="edu-session"
            >
              <FaCalendarAlt />
              <span>2022 — 2026</span>
            </Motion.div>

            {/* Degree Information */}
            <Motion.div
              variants={fadeUp}
              initial={reduceMotion ? "visible" : "hidden"}
              whileInView="visible"
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="edu-degree-content"
            >
              <h2>Bachelor of Science</h2>

              <h3>
                Computer Science & Engineering
              </h3>

              <div className="edu-university-name">
                <FaUniversity />
                <span>University of Global Village</span>
              </div>

              <div className="edu-location">
                <FaMapMarkerAlt />
                <span>Barishal, Bangladesh</span>
              </div>
            </Motion.div>

            {/* Academic Description */}
            <Motion.p
              variants={fadeUp}
              initial={reduceMotion ? "visible" : "hidden"}
              whileInView="visible"
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="edu-description"
            >
              My academic journey in Computer Science and
              Engineering has built a strong foundation in
              programming, software development, database
              management, and analytical problem-solving.
              Completing my graduation marks an important
              milestone in my journey as a Full Stack
              Developer.
            </Motion.p>

            {/* Academic Timeline */}
            <div className="edu-timeline">

              {/* Animated Timeline Line */}
              <Motion.div
                className="edu-timeline-line"
                initial={{ scaleY: reduceMotion ? 1 : 0 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 1.4 }}
                viewport={{ once: true }}
              />

              {/* CGPA */}
              <Motion.div
                variants={fadeUp}
                initial={reduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                transition={{ duration: 0.6, delay: 0.15 }}
                viewport={{ once: true }}
                className="edu-timeline-item"
              >
                <div className="edu-timeline-icon">
                  <FaAward />
                </div>

                <div className="edu-timeline-card">
                  <p className="edu-small-label">
                    Academic Achievement
                  </p>

                  <div className="edu-cgpa">
                    <CGPACounter />
                    <span className="edu-cgpa-total">
                      / 4.00 CGPA
                    </span>
                  </div>

                  <p className="edu-card-description">
                    Final cumulative grade point average
                  </p>
                </div>
              </Motion.div>

              {/* Graduation Status */}
              <Motion.div
                variants={fadeUp}
                initial={reduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="edu-timeline-item"
              >
                <div className="edu-timeline-icon">
                  <FaGraduationCap />
                </div>

                <div className="edu-timeline-card">
                  <p className="edu-small-label">
                    Academic Milestone
                  </p>

                  <h4 className="edu-completed">
                    <FaCheckCircle />
                    Graduation Completed
                  </h4>

                  <p className="edu-card-description">
                    Bachelor of Science in CSE
                  </p>
                </div>
              </Motion.div>

              {/* Academic Focus */}
              <Motion.div
                variants={fadeUp}
                initial={reduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                transition={{ duration: 0.6, delay: 0.45 }}
                viewport={{ once: true }}
                className="edu-timeline-item"
              >
                <div className="edu-timeline-icon">
                  <FaBookOpen />
                </div>

                <div className="edu-timeline-card">
                  <h4 className="edu-focus-title">
                    Academic Focus
                  </h4>

                  <div className="edu-course-list">
                    {courses.map((course) => (
                      <span
                        key={course}
                        className="edu-course-tag"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </Motion.div>

            </div>
          </div>

          {/* Right Side Image */}
          <Motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 40,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            viewport={{ once: true }}
            className="edu-right"
          >
            <div className="edu-photo-wrapper">

              {/* Decorative Elements */}
              <div className="edu-photo-glow" />
              <div className="edu-photo-layer edu-layer-one" />
              <div className="edu-photo-layer edu-layer-two" />

              {/* Main Photo Card */}
              <div className="edu-photo-card">

                <div className="edu-photo-container">
                  <img
                    src={educationImage}
                    alt="My academic journey"
                    loading="lazy"
                    className="edu-photo"
                  />

                  <div className="edu-photo-overlay" />

                  <div className="edu-photo-year">
                    Class of 2026
                  </div>
                </div>

                {/* Photo Footer */}
                <div className="edu-photo-footer">
                  <div>
                    <h3>Academic Journey</h3>
                    <p>University of Global Village</p>
                  </div>

                  <div className="edu-footer-icon">
                    <FaGraduationCap />
                  </div>
                </div>
              </div>

              {/* Floating Icon */}
              <div className="edu-floating-icon">
                <FaGraduationCap />
              </div>

              {/* Decorative Dots */}
              <div className="edu-dot-pattern" />

            </div>

            <p className="edu-photo-quote">
              Learn. Build. Evolve.
            </p>
          </Motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;