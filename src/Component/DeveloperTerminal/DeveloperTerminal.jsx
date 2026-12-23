
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiTerminal,
  FiCode,
  FiUser,
  FiFolder,
  FiBriefcase,
  FiBookOpen,
  FiTrash2,
  FiGitBranch,
  FiCornerDownLeft,
} from "react-icons/fi";
import "./DeveloperTerminal.css";

const commands = {
  help: `AVAILABLE COMMANDS

  whoami      Developer identity
  about       About me
  skills      Technical skills
  projects    Featured projects
  experience  Work experience
  learning    Current learning
  clear       Clear terminal`,

  whoami: "Sharmin Akter | Full Stack Web Developer",

  about: `Hello! I'm Sharmin Akter.

I have a background in Computer Science and Engineering
from the University of Global Village.

I enjoy building modern, responsive and functional
full stack web applications.`,

  skills: `TECHNICAL STACK

Frontend  : React.js, Next.js, TypeScript, Redux Toolkit
Backend   : Node.js, Express.js
Database  : MongoDB, PostgreSQL
Styling   : Tailwind CSS, HTML, CSS
Tools     : Git, GitHub, VS Code`,

  projects: `FEATURED PROJECTS

01. Nomad Atlas    [Group Project]
02. Freelance Task [Personal Project]
03. FoodBridge     [Personal Project]
04. Knowledge Task [Personal Project]`,

  experience: `PROFESSIONAL EXPERIENCE

Frontend Developer
Digital Fighters and Company

- Developed responsive web interfaces
- Worked with React.js and Tailwind CSS
- Collaborated with designers and developers`,

  learning: `CURRENT LEARNING JOURNEY

> Programming Hero Level 2
> Advanced Backend Development
> PostgreSQL
> TypeScript

Always learning. Always improving.`,
};

const quickCommands = [
  { name: "whoami", icon: FiTerminal },
  { name: "about", icon: FiUser },
  { name: "skills", icon: FiCode },
  { name: "projects", icon: FiFolder },
  { name: "experience", icon: FiBriefcase },
  { name: "learning", icon: FiBookOpen },
];

const DeveloperTerminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop =
        terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (value) => {
    const command = value.trim().toLowerCase();

    if (!command) return;

    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);

    if (command === "clear") {
      setHistory([]);
    } else {
      setHistory((prev) => [
        ...prev,
        {
          command,
          output: Object.hasOwn(commands, command)
            ? commands[command]
            : `Command not found: ${command}\nType 'help' to see available commands.`,
        },
      ]);
    }

    setInput("");
    inputRef.current?.focus({ preventScroll: true });
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();

      if (!commandHistory.length) return;

      const index =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(index);
      setInput(commandHistory[index]);
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();

      if (historyIndex === -1) return;

      const index = historyIndex + 1;

      if (index >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(index);
        setInput(commandHistory[index]);
      }
    }

    if (e.key === "Tab" && input.trim()) {
      const available = [...Object.keys(commands), "clear"];

      const match = available.find((command) =>
        command.startsWith(input.trim().toLowerCase())
      );

      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <section
      id="developer-terminal"
      className="relative  overflow-hidden"
    >
      {/* Background effects */}
      <div className="terminal-glow terminal-glow-one" />
      <div className="terminal-glow terminal-glow-two" />

      <div className="relative z-10 max-w-7xl w-[92%] mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center items-center gap-2 text-fuchsia-400 mb-3">
            <FiTerminal />
            <span className="text-sm uppercase tracking-widest">
              Interactive Experience
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Beyond the{" "}
            <span className="terminal-gradient-text">
              Interface
            </span>
          </h2>

          <div className="terminal-heading-line" />

          <p className="text-gray-400 text-sm md:text-base mt-4">
            Explore my developer journey, one command at a time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-7 items-stretch">

          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="terminal-sidebar"
          >
            <div className="terminal-feature-icon">
              <FiCode size={28} />
            </div>

            <h3 className="text-2xl font-semibold text-white mt-5">
              Explore My
              <span className="block terminal-gradient-text">
                Digital World
              </span>
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed my-4">
              A little different from a traditional portfolio.
              Interact with my virtual terminal to discover
              my skills, projects and development journey.
            </p>

            <p className="text-purple-300 text-xs tracking-widest mb-4">
              QUICK COMMANDS
            </p>

            <div className="grid grid-cols-2 gap-3">
              {quickCommands.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  onClick={() => executeCommand(name)}
                  className="terminal-command-button"
                >
                  <Icon />
                  {name}
                </button>
              ))}
            </div>

            <div className="terminal-tip">
              <span className="text-fuchsia-300">Tip:</span>{" "}
              Use Tab to autocomplete and arrow keys
              to navigate command history.
            </div>
          </motion.div>

          {/* Right side terminal */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="terminal-window"
          >
            {/* Window title bar */}
            <div className="terminal-titlebar">
              <div className="flex gap-2">
                <span className="terminal-dot bg-[#ff5f57]" />
                <span className="terminal-dot bg-[#febc2e]" />
                <span className="terminal-dot bg-[#28c840]" />
              </div>

              <span className="text-gray-400 text-xs">
                developer@portfolio — zsh
              </span>

              <button
                aria-label="Clear terminal"
                onClick={() => executeCommand("clear")}
                className="text-gray-400 hover:text-fuchsia-400 transition"
              >
                <FiTrash2 size={15} />
              </button>
            </div>

            {/* Terminal tab */}
            <div className="terminal-tabbar">
              <div className="terminal-active-tab">
                <FiTerminal />
                portfolio.sh
              </div>

              <span className="text-gray-500 text-xs">
                UTF-8
              </span>
            </div>

            {/* Scrollable terminal output */}
            <div
              ref={terminalRef}
              className="terminal-screen"
              data-lenis-prevent
            >
              <div className="terminal-banner">
                <FiCode className="terminal-banner-icon" />

                <div>
                  <h3>DEV.STUDIO</h3>
                  <p>PORTFOLIO TERMINAL v1.0</p>
                </div>
              </div>

              <div className="terminal-boot">
                <p>[✓] Workspace initialized</p>
                <p>[✓] Developer profile loaded</p>
                <p>[✓] Ready to explore</p>
              </div>

              <p className="text-gray-300 mt-5">
                Welcome to my digital workspace.
              </p>

              <p className="text-gray-500 mt-2 mb-6">
                Type <span className="text-fuchsia-400">'help'</span>{" "}
                to discover available commands.
              </p>

              {history.map((item, index) => (
                <div key={index} className="terminal-history">
                  <div className="terminal-prompt">
                    <span className="text-emerald-400">❯</span>
                    <span className="text-purple-400">~</span>
                    <span className="text-fuchsia-300">
                      {item.command}
                    </span>
                  </div>

                  <pre className="terminal-output">
                    {item.output}
                  </pre>
                </div>
              ))}

              {/* Command input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(input);
                }}
                className="terminal-input-row"
              >
                <span className="text-emerald-400">❯</span>
                <span className="text-purple-400">~</span>

                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter command..."
                  aria-label="Terminal command"
                  autoComplete="off"
                  spellCheck={false}
                  className="terminal-input"
                />

                {!input && (
                  <span className="terminal-cursor" />
                )}

                <button
                  type="submit"
                  aria-label="Run command"
                  className="text-purple-400 hover:text-fuchsia-300"
                >
                  <FiCornerDownLeft />
                </button>
              </form>
            </div>

            {/* Bottom status bar */}
            <div className="terminal-statusbar">
              <span className="flex items-center gap-2 text-purple-300">
                <FiGitBranch />
                main
              </span>

              <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 text-emerald-400">
                  <span className="terminal-online-dot" />
                  Online
                </span>

                <span className="text-gray-500">v1.0.0</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperTerminal;
