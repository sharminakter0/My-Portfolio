
import { useRef } from "react";
import { Link } from "react-router";

import {
  motion as Motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  FiGithub,
  FiExternalLink,
  FiArrowUpRight,
  FiLayers,
} from "react-icons/fi";

import { FaReact, FaNodeJs } from "react-icons/fa";

import {
  SiTailwindcss,
  SiFirebase,
  SiMongodb,
  SiExpress,
  SiRedux,
  SiJavascript,
  SiD3Dotjs,
} from "react-icons/si";

import { projects } from "../../data/projectsData";

import "./Projects.css";

const techIcons = {
  React: <FaReact className="text-cyan-400" />,
  Redux: <SiRedux className="text-purple-400" />,
  JavaScript: <SiJavascript className="text-yellow-400" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  MongoDB: <SiMongodb className="text-green-500" />,
  Express: <SiExpress className="text-gray-300" />,
  Firebase: <SiFirebase className="text-amber-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-cyan-400" />,
  "D3.js": <SiD3Dotjs className="text-orange-400" />,
};

const Projects = () => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      id="projects"
      className="projects-section py-15 scroll-mt-20"
    >
      <div className="max-w-7xl w-[92%] mx-auto">

        {/* Section Heading */}

        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-[#d65ce5] uppercase tracking-[4px] text-xs font-semibold mb-3">
            Selected Work
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]">
            My Projects
          </h2>

          <div className="project-heading-line" />

          <p className="text-gray-400 text-sm md:text-base mt-5">
            A collection of ideas brought to life through code.
          </p>
        </Motion.div>

        {/* Projects Showcase */}

        <div ref={sectionRef} className="projects-showcase">

          {/* Scroll Progress Line */}

          <div className="project-timeline">
            <Motion.div
              className="project-timeline-progress"
              style={{
                scaleY: reduceMotion ? 1 : progress,
              }}
            />
          </div>

          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <article
                key={project.id}
                className={`project-row ${
                  reverse ? "project-row-reverse" : ""
                }`}
              >

                {/* Timeline Dot */}

                <Motion.div
                  className="project-timeline-dot"
                  initial={reduceMotion ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Project Image */}

                <Motion.div
                  className="project-visual"
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: reverse ? 45 : -45,
                          y: 20,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.75,
                    ease: "easeOut",
                  }}
                >
                  <div className="project-image-glow" />

                  <div className="project-browser">

                    {/* Browser Top Bar */}

                    <div className="project-browser-bar">
                      <div className="project-browser-dots">
                        <span />
                        <span />
                        <span />
                      </div>

                      <span className="project-browser-title">
                        {project.title}
                      </span>

                      <FiLayers className="text-purple-400" />
                    </div>

                    {/* Project Image Link */}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="project-image-wrapper"
                      aria-label={`View ${project.title} details`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} project showcase`}
                        className="project-image"
                        loading="lazy"
                        decoding="async"
                      />

                      <span className="project-image-overlay">
                        <span className="project-image-arrow">
                          <FiArrowUpRight />
                        </span>
                      </span>
                    </Link>
                  </div>

                  <div className="project-image-caption">
                    <span>PROJECT SHOWCASE</span>

                    <span>
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>
                </Motion.div>

                {/* Project Content */}

                <Motion.div
                  className="project-content"
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: reverse ? -45 : 45,
                          y: 20,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: reduceMotion ? 0 : 0.1,
                    ease: "easeOut",
                  }}
                >
                  <span className="project-big-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="project-featured-label">
                    <span />
                    Featured Project
                  </div>

                  <h3 className="project-title">
                    {project.title}
                  </h3>

                  <p className="project-category">
                    {project.category}
                  </p>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {/* Technology Stack */}

                  <div className="project-tech-list">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="project-tech-item"
                      >
                        {techIcons[tech]}
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Actions */}

                  <div className="project-actions">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-button"
                      >
                        Live Demo
                        <FiExternalLink />
                      </a>
                    )}

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-button"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <FiGithub />
                        GitHub
                      </a>
                    )}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="project-details-button"
                    >
                      View Details
                      <FiArrowUpRight />
                    </Link>
                  </div>
                </Motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
