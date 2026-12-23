
import { Link } from "react-scroll";
import { useState, useEffect, useRef } from "react";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUserCircle,
  FaCode,
  FaGraduationCap,
  FaBriefcase,
  FaTerminal,
  FaVideo,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import profileImage from "../../assets/logo (2).png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const navbarRef = useRef(null);

  const navItems = [
    {
      id: 1,
      label: "Home",
      to: "hero",
    },
    {
      id: 2,
      label: "About",
      children: [
        {
          label: "About Me",
          to: "about",
          icon: FaUserCircle,
        },
        {
          label: "My Skills",
          to: "my-skills",
          icon: FaCode,
        },
        {
          label: "Education",
          to: "education",
          icon: FaGraduationCap,
        },
        {
          label: "Experience",
          to: "experience",
          icon: FaBriefcase,
        },
      ],
    },
    {
      id: 3,
      label: "Projects",
      to: "projects",
    },
    {
      id: 4,
      label: "Blogs",
      to: "blogs",
    },
    {
      id: 5,
      label: "Explore",
      children: [
        {
          label: "Developer Terminal",
          to: "developer-terminal",
          icon: FaTerminal,
        },
        {
          label: "Video Resume",
          to: "video-resume",
          icon: FaVideo,
        },
      ],
    },
  ];

  const closeMenu = () => {
    setOpen(false);
    setDropdown(null);
  };

  const toggleDropdown = (id) => {
    setDropdown((prev) => (prev === id ? null : id));
  };

  // Close menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      ref={navbarRef}
      className="fixed top-0 left-0 w-full z-[40] navbar-enter"
    >
      <div className="bg-[#120515]/90 backdrop-blur-xl border-b border-purple-500/20 shadow-lg shadow-purple-950/20">

        <div className="max-w-7xl w-[93%] mx-auto h-[65px] flex items-center justify-between">

          {/* Logo - Same Design */}

          <a
            href="#hero"
            onClick={closeMenu}
            className="flex items-center shrink-0"
          >
            <img
              src={profileImage}
              alt="Sharmin Akter"
              className="w-13 h-10 -mr-2 -mt-1 object-cover"
            />

            <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-[#ac43f7] to-[#ea91fc] bg-clip-text text-transparent whitespace-nowrap">
              Sharmin
            </h1>
          </a>

          {/* Desktop Navigation */}

          <nav className="hidden md:flex items-center gap-5 lg:gap-5">

            {navItems.map((item, index) => (
              <div key={item.id} className="relative">

                {item.children ? (
                  <>
                    {/* Dropdown Button */}

                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.id)}
                      aria-expanded={dropdown === item.id}
                      className={`nav-link relative flex items-center gap-1.5 cursor-pointer text-sm lg:text-base transition-colors duration-300 ${
                        dropdown === item.id
                          ? "text-purple-400"
                          : "text-gray-300 hover:text-white"
                      }`}
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      {item.label}

                      <FaChevronDown
                        className={`text-[10px] transition-transform duration-300 ${
                          dropdown === item.id
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                      <span className="nav-underline"></span>
                    </button>

                    {/* Dropdown Menu */}

                    <AnimatePresence>
                      {dropdown === item.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-5 min-w-[220px] p-2 rounded-xl border border-purple-500/25 bg-[#1c0b26]/95 backdrop-blur-xl shadow-2xl shadow-purple-950/40"
                        >
                          {item.children.map((child) => {
                            const Icon = child.icon;

                            return (
                              <Link
                                key={child.to}
                                to={child.to}
                                spy={true}
                                smooth={true}
                                offset={-20}
                                duration={700}
                                onClick={closeMenu}
                                activeClass="nav-active"
                                className="group flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-gray-300 cursor-pointer hover:bg-purple-500/10 hover:text-purple-300 transition-all duration-300"
                              >
                                <Icon className="text-purple-400 group-hover:scale-110 transition-transform duration-300" />

                                {child.label}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={-20}
                    duration={700}
                    onClick={closeMenu}
                    className="nav-link relative cursor-pointer text-sm lg:text-base text-gray-300 hover:text-white transition-colors duration-300"
                    activeClass="nav-active"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    {item.label}
                    <span className="nav-underline"></span>
                  </Link>
                )}
              </div>
            ))}

            {/* Premium Contact Button */}

            <Link
              to="contact"
              smooth={true}
              offset={-20}
              duration={700}
              onClick={closeMenu}
              className="group relative overflow-hidden flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#9333ea] to-[#c026d3] text-white text-sm font-medium cursor-pointer shadow-lg shadow-purple-900/30 hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

              Contact

              <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>

          </nav>

          {/* Mobile Menu Button */}

          <button
            onClick={() => {
              setOpen(!open);
              setDropdown(null);
            }}
            className="md:hidden text-white text-2xl p-2 hover:text-purple-400 transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Navigation */}

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-purple-500/20"
            >
              <nav className="max-w-7xl w-[92%] mx-auto py-4 flex flex-col gap-2 max-h-[75vh] overflow-y-auto">

                {navItems.map((item) => (
                  <div key={item.id}>

                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleDropdown(item.id)}
                          aria-expanded={dropdown === item.id}
                          className="w-full flex items-center justify-between px-4 py-3 text-gray-300 hover:text-purple-400 rounded-lg hover:bg-purple-500/10 transition-all"
                        >
                          {item.label}

                          <FaChevronDown
                            className={`text-xs transition-transform duration-300 ${
                              dropdown === item.id
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {dropdown === item.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 pl-3 border-l border-purple-500/30 my-2 flex flex-col gap-1">

                                {item.children.map((child) => {
                                  const Icon = child.icon;

                                  return (
                                    <Link
                                      key={child.to}
                                      to={child.to}
                                      smooth={true}
                                      offset={-10}
                                      duration={700}
                                      onClick={closeMenu}
                                      className="flex items-center gap-3 px-3 py-3 text-sm text-gray-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg cursor-pointer transition-all"
                                    >
                                      <Icon className="text-purple-400" />
                                      {child.label}
                                    </Link>
                                  );
                                })}

                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        smooth={true}
                        offset={-10}
                        duration={700}
                        onClick={closeMenu}
                        className="block px-4 py-3 rounded-lg text-gray-300 hover:text-purple-400 hover:bg-purple-500/10 cursor-pointer transition-all"
                      >
                        {item.label}
                      </Link>
                    )}

                  </div>
                ))}

                {/* Mobile Contact Button */}

                <Link
                  to="contact"
                  smooth={true}
                  offset={-10}
                  duration={700}
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 mt-3 py-3 rounded-lg bg-gradient-to-r from-[#9333ea] to-[#c026d3] text-white font-medium cursor-pointer"
                >
                  Contact
                  <FiArrowUpRight />
                </Link>

              </nav>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
};

export default Navbar;
