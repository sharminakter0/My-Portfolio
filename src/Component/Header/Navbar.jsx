import { Link } from "react-scroll";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import profileImage from "../../assets/logo (2).png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: 1, label: "Home", to: "hero" },
    { id: 2, label: "About", to: "about" },
    { id: 3, label: "Skills", to: "my-skills" },
    { id: 4, label: "Education", to: "education" },
    { id: 5, label: "Experience", to: "experience" },
    { id: 6, label: "Projects", to: "projects" },
    { id: 7, label: "Contact", to: "contact" },

  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[40] navbar-enter">
      <div className="bg-[#120515]/90 backdrop-blur-xl border-b border-purple-500/20 shadow-lg shadow-purple-950/20">
        <div className="max-w-7xl w-[93%] mx-auto h-[65px] flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center shrink-0">
            <img
              src={profileImage}
              alt="Sharmin Akter"
              className="w-13 h-10 -mr-2 -mt-1 object-cover "
            />

            <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-[#ac43f7] to-[#ea91fc] bg-clip-text text-transparent whitespace-nowrap">
              Sharmin
            </h1>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-5">
            {navItems.map(({ id, label, to }, index) => (
              <Link
                key={id}
                to={to}
                spy={true}
                smooth={true}
                offset={-20}
                duration={700}
                onClick={() => setOpen(false)}
                className="nav-link relative cursor-pointer text-sm lg:text-base text-gray-300 hover:text-white transition-colors duration-300"
                activeClass="nav-active"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {label}
                <span className="nav-underline"></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-2xl p-2 hover:text-purple-400 transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            open
              ? "max-h-[400px] opacity-100 border-t border-purple-500/20"
              : "max-h-0 opacity-0"
          }`}
        >
          <nav className="max-w-7xl w-[92%] mx-auto py-3 flex flex-col items-center gap-4">
            {navItems.map(({ id, label, to }, index) => (
              <Link
                key={id}
                to={to}
                smooth={true}
                offset={-10}
                duration={700}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300"
                style={{
                  transitionDelay: open ? `${index * 50}ms` : "0ms",
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
