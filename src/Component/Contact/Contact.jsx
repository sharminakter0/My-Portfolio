import { motion, useReducedMotion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiArrowUpRight,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaTelegram,
} from "react-icons/fa";

const email = "sharminakter0sr@gmail.com";
const phone = "01315770806";
const internationalPhone = "+880" + phone.slice(1);

const contactItems = [
  {
    title: "Email",
    subtitle: "Send me a message",
    value: email,
    link: `mailto:${email}`,
    icon: FiMail,
    color: "#f472b6",
    action: "Email Me",
  },
  {
    title: "Phone",
    subtitle: "Direct communication",
    value: phone,
    link: `tel:${internationalPhone}`,
    icon: FiPhone,
    color: "#c084fc",
    action: "Call Me",
  },
  {
    title: "WhatsApp",
    subtitle: "Quick conversation",
    value: phone,
    link: `https://wa.me/${internationalPhone.slice(1)}`,
    icon: FaWhatsapp,
    color: "#4ade80",
    action: "Let's Chat",
    external: true,
  },
];

const Contact = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative py-20 overflow-hidden"
    >
      <div className="w-[92%] mx-auto relative">

        {/* Section Header */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-purple-400 text-xs tracking-[4px] uppercase mb-4">
            ✦ Let's Connect ✦
          </p>

          <motion.h1
            animate={
              reduceMotion
                ? {}
                : {
                    backgroundPosition: [
                      "0% 50%",
                      "100% 50%",
                      "0% 50%",
                    ],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundImage:
                "linear-gradient(90deg, #b227c2, #ea46ed, #d8b4fe, #b227c2)",
              backgroundSize: "300% 100%",
            }}
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent mb-4"
          >
            Get In Touch
          </motion.h1>

          <motion.div
            animate={
              reduceMotion
                ? {}
                : { scaleX: [0.8, 1.2, 0.8] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-20 h-[3px] rounded-full bg-gradient-to-r from-[#b227c2] to-[#ea46ed] mx-auto mb-5"
          />

          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Have a project in mind or an exciting
            opportunity? Let's connect and turn ideas
            into reality.
          </p>
        </motion.div>

        {/* Contact Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[872px] mx-auto">

          {contactItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.link}
                target={item.external ? "_blank" : undefined}
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -6 }
                }
                className="group relative w-full max-w-[280px] mx-auto overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-br from-[#21102c] to-[#14081d] px-4 py-5 text-center hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-900/20 transition-colors duration-300"
              >

                {/* Continuous Animated Top Line */}

                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          x: ["-100%", "100%"],
                        }
                  }
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 1.5,
                  }}
                  className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent"
                />

                {/* Floating Icon */}

                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          y: [0, -6, 0],
                          rotate: [0, -4, 4, 0],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.7,
                  }}
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}12`,
                    borderColor: `${item.color}30`,
                  }}
                  className="w-11 h-11 mx-auto mb-3 rounded-xl border flex items-center justify-center group-hover:brightness-125 transition-all"
                >
                  <Icon className="text-xl" />
                </motion.div>

                {/* Contact Information */}

                <h3 className="text-base font-semibold text-white mb-1">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-xs mb-2">
                  {item.subtitle}
                </p>

                <p className="text-gray-300 text-xs break-all leading-relaxed">
                  {item.value}
                </p>

                {/* Card Action */}

                <div className="border-t border-purple-500/15 mt-3 pt-3 flex items-center justify-center gap-2 text-purple-400 text-xs font-medium group-hover:text-purple-300">

                  {item.action}

                  <FiArrowUpRight className="text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />

                </div>

              </motion.a>
            );
          })}

        </div>

        {/* Social Connection */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center"
        >

          <div className="flex items-center justify-center gap-4 mb-5">

            <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-500/50" />

            <p className="text-gray-400 text-xs tracking-widest uppercase">
              Connect With Me
            </p>

            <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-500/50" />

          </div>

          <motion.a
            href={`https://t.me/${internationalPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            animate={
              reduceMotion
                ? {}
                : { y: [0, -5, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={
              reduceMotion ? {} : { scale: 1.12 }
            }
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#21102c] border border-purple-500/30 text-sky-400 hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/10 transition-colors"
          >
            <FaTelegram className="text-2xl" />
          </motion.a>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;