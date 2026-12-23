
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaReact,
} from "react-icons/fa";
import {
  FiMail,
  FiArrowUpRight,
  FiArrowUp,
  FiCode,
  FiHeart,
  FiChevronRight,
} from "react-icons/fi";
import { SiTailwindcss } from "react-icons/si";
import "./Footer.css";

const quickLinks = [
  { name: "Home", to: "hero" },
  { name: "About Me", to: "about" },
  { name: "My Skills", to: "my-skills" },
  { name: "Experience", to: "experience" },
  { name: "Projects", to: "projects" },
];

const exploreLinks = [
  { name: "Education", to: "education" },
  { name: "My Blogs", to: "blogs" },
  { name: "Developer Terminal", to: "developer-terminal" },
  { name: "Video Resume", to: "video-resume" },
  { name: "Contact", to: "contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/sharminakter0",
    color: "#e5e7eb",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/sharmin-akter0s/",
    color: "#60a5fa",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    url: "https://www.facebook.com/sharminakter0s",
    color: "#3b82f6",
  },
  {
    name: "Email",
    icon: FiMail,
    url: "mailto:sharminakter0sr@gmail.com",
    color: "#f87171",
  },
];

const Footer = () => {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const renderLinks = (links) =>
    links.map(({ name, to }) => (
      <Link
        key={to}
        to={to}
        smooth={!reduceMotion}
        duration={1}
        offset={-70}
        href={`#${to}`}
        className="footer-nav-link"
      >
        <FiChevronRight className="footer-link-arrow" />
        {name}
      </Link>
    ));

  return (
    <footer className="premium-footer relative overflow-hidden text-white">

      {/* Continuous background effects */}
      <div className="footer-top-line" />
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />

      <FiCode className="footer-floating-icon footer-code-icon" />
      <FaReact className="footer-floating-icon footer-react-icon" />

      <div className="relative z-10 max-w-7xl w-[92%] mx-auto">

        {/* Call to action */}
        <motion.div
          {...reveal}
          className="footer-cta"
        >
          <div>
            <div className="flex items-center gap-2 text-fuchsia-400 text-xs uppercase tracking-widest mb-3">
              <FiCode />
              Let's Connect
            </div>

            <h2 className="text-2xl md:text-3xl font-bold leading-snug">
              Let's Build Something{" "}
              <span className="footer-gradient-text">
                Great Together.
              </span>
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Turning ideas into meaningful digital experiences.
            </p>
          </div>

          <Link
            to="contact"
            smooth={!reduceMotion}
            duration={1}
            offset={-70}
            href="#contact"
            className="footer-contact-button"
          >
            Get In Touch
            <FiArrowUpRight size={19} />
          </Link>
        </motion.div>

        {/* Main footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] gap-10 py-12">

          {/* Branding */}
          <motion.div {...reveal}>
            <div className="flex items-center gap-3 mb-3">
              <div className="footer-brand-icon">
                <FiCode size={23} />
              </div>

              <h2 className="text-2xl font-bold footer-gradient-text">
                Sharmin Akter.
              </h2>
            </div>

            <p className="text-purple-300 text-sm font-medium">
              Full Stack Web Developer
            </p>

            <p className="text-gray-400 text-sm leading-relaxed mt-4 max-w-sm">
              Passionate about building modern, scalable and
              user-friendly web applications with clean code,
              creative solutions and meaningful experiences.
            </p>

            <h3 className="text-xs uppercase tracking-widest text-gray-400 mt-6 mb-3">
              Connect With Me
            </h3>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ name, icon: Icon, url, color }) => (
                <motion.a
                  key={name}
                  href={url}
                  target={name === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  style={{ "--social-color": color }}
                  className="footer-social-icon"
                  whileHover={
                    reduceMotion ? {} : { y: -5, scale: 1.08 }
                  }
                  whileTap={reduceMotion ? {} : { scale: 0.95 }}
                >
                  <Icon size={19} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div {...reveal}>
            <h3 className="footer-column-title">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {renderLinks(quickLinks)}
            </div>
          </motion.div>

          {/* Explore links */}
          <motion.div {...reveal}>
            <h3 className="footer-column-title">
              Explore More
            </h3>

            <div className="flex flex-col gap-3">
              {renderLinks(exploreLinks)}
            </div>
          </motion.div>
        </div>

        {/* Bottom footer */}
        <div className="footer-bottom">
          <div>
            <p className="text-gray-400 text-xs sm:text-sm">
              © {new Date().getFullYear()} Sharmin Akter.
              All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mt-3">
              Designed & Developed with

              <FiHeart className="footer-heart" />

              using

              <FaReact className="footer-react" />
              <span className="text-purple-300">React</span>

              &

              <SiTailwindcss className="text-cyan-400" />
              <span className="text-purple-300">Tailwind CSS</span>
            </div>
          </div>

          {/* Back to top */}
          <Link
            to="hero"
            smooth={!reduceMotion}
            duration={1}
            href="#hero"
            aria-label="Back to top"
            className="footer-back-top"
          >
            <FiArrowUp size={18} />
            <span>Back to Top</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
