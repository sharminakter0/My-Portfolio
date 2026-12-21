import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiTarget,
  FiTrendingUp,
  FiCheckCircle,
  FiGlobe,
  FiBarChart2,
  FiBriefcase,
  FiUsers,
  FiGrid,
  FiActivity,
  FiMonitor,
  FiSearch,
  FiDatabase,
  FiHeart,
  FiShield,
  FiBookOpen,
  FiCode,
  FiZap,
  FiAlertCircle,
  FiUser,
  FiCompass,
} from "react-icons/fi";

import {
  FaReact,
  FaNodeJs,
  FaJs,
} from "react-icons/fa";

import {
  SiRedux,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFirebase,
  SiD3Dotjs,
} from "react-icons/si";

import { projects } from "../../../data/projectsData";
import "./ProjectDetails.css";

/* =========================================
   FEATURE ICONS
========================================= */

const featureIcons = {
  globe: FiGlobe,
  chart: FiBarChart2,
  briefcase: FiBriefcase,
  users: FiUsers,
  dashboard: FiGrid,
  target: FiTarget,
  activity: FiActivity,
  monitor: FiMonitor,
  search: FiSearch,
  database: FiDatabase,
  heart: FiHeart,
  shield: FiShield,
  book: FiBookOpen,
};

/* =========================================
   TECHNOLOGY ICONS
========================================= */

const technologyIcons = {
  React: {
    icon: FaReact,
    color: "#61DAFB",
  },
  Redux: {
    icon: SiRedux,
    color: "#A78BFA",
  },
  JavaScript: {
    icon: FaJs,
    color: "#F7DF1E",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  "Node.js": {
    icon: FaNodeJs,
    color: "#83CD29",
  },
  Express: {
    icon: SiExpress,
    color: "#E5E7EB",
  },
  MongoDB: {
    icon: SiMongodb,
    color: "#47A248",
  },
  Firebase: {
    icon: SiFirebase,
    color: "#FFCA28",
  },
  "D3.js": {
    icon: SiD3Dotjs,
    color: "#F9A03C",
  },
};

const roleIcons = {
  User: FiUser,
  Provider: FiBriefcase,
  Admin: FiShield,
};

/* =========================================
   REUSABLE SCROLL ANIMATION
========================================= */

const Reveal = ({
  children,
  className = "",
  delay = 0,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 22 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
};

/* =========================================
   REUSABLE SECTION HEADING
========================================= */

const SectionHeading = ({
  number,
  icon: Icon,
  title,
  subtitle,
}) => {
  return (
    <div className="pd-section-heading">
      <div className="pd-section-icon">
        <Icon />
      </div>

      <div className="pd-section-heading-text">
        <span className="pd-section-number">
          SECTION {String(number).padStart(2, "0")}
        </span>

        <h2 className="pd-gradient-text">
          {title}
        </h2>

        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="pd-section-decoration" />
    </div>
  );
};

/* =========================================
   MAIN PROJECT DETAILS COMPONENT
========================================= */

const ProjectDetails = () => {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.slug === id
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [id]);

  if (!project) {
    return (
      <section className="project-details-page pd-not-found">
        <FiAlertCircle size={45} />

        <h1 className="pd-gradient-text text-3xl font-bold">
          Project Not Found
        </h1>

        <Link
          to="/#projects"
          className="pd-back-button"
        >
          <FiArrowLeft />
          Back to Projects
        </Link>
      </section>
    );
  }

  const hasRoles = project.roles?.length > 0;

  const otherProjects = projects.filter(
    (item) => item.id !== project.id
  );

  const projectNumber =
    projects.findIndex(
      (item) => item.id === project.id
    ) + 1;

  const statistics = [
    {
      icon: FiCode,
      value: project.technologies.length,
      label: "Technologies",
    },
    {
      icon: FiZap,
      value: project.features.length,
      label: "Key Features",
    },
    {
      icon: hasRoles ? FiUsers : FiTrendingUp,
      value: hasRoles
        ? project.roles.length
        : project.improvements.length,
      label: hasRoles
        ? "User Roles"
        : "Future Plans",
    },
  ];

  return (
    <section className="project-details-page">
      {/* Animated Background */}

      <div
        className="pd-background"
        aria-hidden="true"
      >
        <div className="pd-glow pd-glow-one" />
        <div className="pd-glow pd-glow-two" />

        {Array.from({ length: 16 }, (_, index) => (
          <span
            key={index}
            className="pd-particle"
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 19 + 7) % 100}%`,
              animationDelay: `${index * -0.7}s`,
            }}
          />
        ))}
      </div>

      <div className="pd-container">

        {/* =================================
            TOP NAVIGATION
        ================================= */}

        <div className="pd-topbar">
          <Link
            to="/#projects"
            className="pd-back-button"
          >
            <FiArrowLeft />
            Back to Projects
          </Link>

          <span className="pd-project-count">
            PROJECT{" "}
            {String(projectNumber).padStart(2, "0")}
            {" / "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* =================================
            PROJECT HERO
        ================================= */}

        <Reveal className="pd-hero">
          <div className="pd-tags">
            <span>
              {project.projectType === "Group Project" ? (
                <FiUsers />
              ) : (
                <FiUser />
              )}

              {project.projectType}
            </span>

            <span>
              <FiCode />
              {project.developmentType}
            </span>

            <span>
              <FiLayers />
              {project.category}
            </span>
          </div>

          <h1 className="pd-gradient-text">
            {project.title}
          </h1>

          <p className="pd-tagline">
            {project.tagline}
          </p>
        </Reveal>

        {/* =================================
            PROJECT SHOWCASE
        ================================= */}

        <Reveal
          className="pd-showcase"
          delay={0.1}
        >
          <img
            src={project.image}
            alt={`${project.title} website showcase`}
            className="pd-main-image"
          />

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="pd-image-link"
            >
              <FiGlobe />
              Visit Live Website
              <FiArrowUpRight />
            </a>
          )}
        </Reveal>

        {/* =================================
            PROJECT STATISTICS
        ================================= */}

        <div className="pd-stats">
          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <Reveal
                key={stat.label}
                className="pd-stat-card"
                delay={index * 0.08}
              >
                <Icon
                  className="pd-stat-icon"
                  style={{
                    "--float-delay": `${index * -0.8}s`,
                  }}
                />

                <h3>
                  {String(stat.value).padStart(2, "0")}
                </h3>

                <p>{stat.label}</p>
              </Reveal>
            );
          })}
        </div>

        {/* =================================
            01. PROJECT OVERVIEW
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={1}
            icon={FiLayers}
            title="Project Overview"
            subtitle="Understanding the idea behind the project."
          />

          <div className="pd-overview-card">
            <div className="pd-overview-content">
              <h3>{project.tagline}</h3>

              <p>
                {project.overview ||
                  project.description}
              </p>
            </div>

            <div className="pd-overview-meta">
              <div className="pd-meta-item">
                <FiUsers />

                <div>
                  <span>Project Type</span>
                  <h4>{project.projectType}</h4>
                </div>
              </div>

              <div className="pd-meta-item">
                <FiCode />

                <div>
                  <span>Development</span>
                  <h4>{project.developmentType}</h4>
                </div>
              </div>

              <div className="pd-meta-item">
                <FiGrid />

                <div>
                  <span>Category</span>
                  <h4>{project.category}</h4>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* =================================
            02. PROJECT OBJECTIVES
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={2}
            icon={FiTarget}
            title="Project Objectives"
            subtitle="The goals and purpose behind the development."
          />

          <div className="pd-objective-grid">
            {project.objectives.map(
              (objective, index) => (
                <Reveal
                  key={index}
                  className="pd-objective-card"
                  delay={index * 0.06}
                >
                  <div className="pd-objective-icon">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <span>
                      OBJECTIVE{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p>{objective}</p>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </Reveal>

        {/* =================================
            03. KEY FEATURES
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={3}
            icon={FiZap}
            title="Key Features & Functionality"
            subtitle="Exploring the core capabilities of the application."
          />

          <div className="pd-feature-grid">
            {project.features.map(
              (feature, index) => {
                const Icon =
                  featureIcons[feature.icon] ||
                  FiZap;

                return (
                  <Reveal
                    key={feature.title}
                    className="pd-feature-card"
                    delay={index * 0.05}
                  >
                    <span className="pd-feature-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="pd-feature-icon">
                      <Icon />
                    </div>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>
                  </Reveal>
                );
              }
            )}
          </div>
        </Reveal>

        {/* =================================
            04. USER ROLES
            Only visible when roles exist
        ================================= */}

        {hasRoles && (
          <Reveal className="pd-section">
            <SectionHeading
              number={4}
              icon={FiUsers}
              title="User Roles & Dashboards"
              subtitle="Dedicated experiences for different platform users."
            />

            <div className="pd-role-grid">
              {project.roles.map((role, index) => {
                const Icon =
                  roleIcons[role.title] || FiUser;

                return (
                  <Reveal
                    key={role.title}
                    className="pd-role-card"
                    delay={index * 0.08}
                  >
                    <div className="pd-feature-icon">
                      <Icon />
                    </div>

                    <h3>{role.title}</h3>

                    <p>{role.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* =================================
            TECHNOLOGY STACK
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={hasRoles ? 5 : 4}
            icon={FiCode}
            title="Technology Stack"
            subtitle="Technologies used to bring the project to life."
          />

          <div className="pd-tech-grid">
            {project.technologies.map(
              (technology, index) => {
                const tech =
                  technologyIcons[technology];

                const Icon = tech?.icon || FiCode;

                return (
                  <Reveal
                    key={technology}
                    className="pd-tech-card"
                    delay={index * 0.05}
                  >
                    <Icon
                      className="pd-tech-icon"
                      style={{
                        "--tech-color":
                          tech?.color || "#C084FC",
                        "--float-delay":
                          `${index * -0.6}s`,
                      }}
                    />

                    <span>{technology}</span>
                  </Reveal>
                );
              }
            )}
          </div>
        </Reveal>

        {/* =================================
            DEVELOPMENT CHALLENGES
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={hasRoles ? 6 : 5}
            icon={FiAlertCircle}
            title="Development Challenges"
            subtitle="Technical challenges encountered during the development journey."
          />

          <div className="pd-challenge-grid">
            {project.challenges.map(
              (challenge, index) => (
                <Reveal
                  key={index}
                  className="pd-challenge-card"
                  delay={index * 0.06}
                >
                  <div className="pd-challenge-heading">
                    <FiActivity />

                    <span>
                      CHALLENGE{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p>{challenge}</p>
                </Reveal>
              )
            )}
          </div>
        </Reveal>

        {/* =================================
            FUTURE ROADMAP
        ================================= */}

        <Reveal className="pd-section">
          <SectionHeading
            number={hasRoles ? 7 : 6}
            icon={FiTrendingUp}
            title="Future Roadmap"
            subtitle="Potential improvements and the next steps for the project."
          />

          <div className="pd-roadmap">
            {project.improvements.map(
              (improvement, index) => (
                <Reveal
                  key={index}
                  className="pd-roadmap-item"
                  delay={index * 0.05}
                >
                  <div className="pd-roadmap-dot">
                    <FiTrendingUp />
                  </div>

                  <div className="pd-roadmap-card">
                    <span>
                      PLANNED IMPROVEMENT{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p>{improvement}</p>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </Reveal>

        {/* =================================
            LIVE PROJECT & GITHUB
        ================================= */}

        <Reveal className="pd-project-links">
          <div>
            <h2 className="pd-gradient-text">
              Explore the Project
            </h2>

            <p>
              Experience the live application or
              explore the client-side source code.
            </p>
          </div>

          <div className="pd-actions">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-live-button"
              >
                <FiGlobe />
                Live Project
                <FiExternalLink />
              </a>
            )}

            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-github-button"
              >
                <FiGithub />
                GitHub Client
                <FiArrowUpRight />
              </a>
            )}
          </div>
        </Reveal>

        {/* =================================
            EXPLORE MORE PROJECTS
        ================================= */}

        <div className="pd-more-projects">
          <Reveal className="pd-more-heading">
            <span className="pd-section-label">
              <FiCompass />
              MORE OF MY WORK
            </span>

            <h2 className="pd-gradient-text">
              Explore More Projects
            </h2>

            <p>
              Discover more ideas, technologies,
              and experiences from my development
              journey.
            </p>

            <div className="pd-heading-line" />
          </Reveal>

          <div className="pd-other-grid">
            {otherProjects.map((item, index) => (
              <Reveal
                key={item.id}
                delay={index * 0.08}
              >
                <Link
                  to={`/projects/${item.slug}`}
                  className="pd-other-card"
                >
                  <div className="pd-other-image">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />

                    <span className="pd-other-type">
                      {item.projectType}
                    </span>
                  </div>

                  <div className="pd-other-content">
                    <h3>{item.title}</h3>

                    <p>{item.category}</p>

                    <div className="pd-other-bottom">
                      <span>View Project Details</span>

                      <div className="pd-other-arrow">
                        <FiArrowUpRight />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* =================================
            FOOTER
        ================================= */}

        <div className="pd-footer">
          <p>
            Designed & Developed with Passion.
          </p>

          <Link
            to="/#projects"
            className="pd-back-button"
          >
            <FiArrowLeft />
            Back to All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;