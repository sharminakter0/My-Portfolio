import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiClock, FiX } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa";
import blogData from "../../data/blogData";
import "./Blog.css";

const Blog = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    if (!selectedBlog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedBlog(null);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedBlog]);

  return (
    <section id="blogs" className="relative pb-19 pt-6 overflow-hidden">
      {/* Background Effect */}
      <div className="blog-glow blog-glow-one" />
      <div className="blog-glow blog-glow-two" />

      <div className="relative z-10 max-w-7xl w-[92%] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 text-fuchsia-400 mb-3">
            <FaBookOpen />
            <span className="text-sm tracking-widest uppercase">
              Stories & Insights
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            My <span className="blog-gradient-text">Blogs</span>
          </h2>

          <div className="blog-heading-line" />

          <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            Sharing my experiences, challenges, and lessons learned throughout
            my development journey.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
          {blogData.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              className="blog-card group"
            >
              {/* Blog Image */}
              <div className="relative overflow-hidden h-48 sm:h-52">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#120515] via-transparent to-transparent" />

                <span className="absolute top-4 left-4 blog-category">
                  {blog.category}
                </span>
              </div>

              {/* Blog Content */}
              <div className="p-5 md:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-purple-300 mb-3">
                  <FiClock />
                  {blog.readTime}
                </div>

                <h3 className="text-lg md:text-xl font-semibold text-white mb-3 group-hover:text-fuchsia-300 transition-colors">
                  {blog.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {blog.description}
                </p>

                <button
                  onClick={() => setSelectedBlog(blog)}
                  className="blog-read-button mt-auto self-start"
                >
                  Read Full Story
                  <FiArrowUpRight className="text-lg" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Story Modal */}
      {createPortal(
        <AnimatePresence>
          {selectedBlog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBlog(null)}
              className="blog-modal-overlay"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="blog-modal-title"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="blog-modal-container"
              >
                {/* Fixed Modal Header */}
                <div className="blog-modal-header">
                  <span className="text-fuchsia-400 text-sm">
                    {selectedBlog.category}
                  </span>

                  <button
                    autoFocus
                    aria-label="Close blog"
                    onClick={() => setSelectedBlog(null)}
                    className="p-2 rounded-full bg-purple-950/90 text-white hover:bg-fuchsia-700 transition"
                  >
                    <FiX size={22} />
                  </button>
                </div>

                {/* Scrollable Modal Content */}
                <div
                  className="blog-modal-body"
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                >
                  <img
                    src={selectedBlog.image}
                    alt={selectedBlog.title}
                    className="w-full h-52 md:h-64 object-cover"
                  />

                  <div className="p-5 md:p-8">
                    <div className="flex items-center gap-2 text-xs text-purple-300 mb-3">
                      <FiClock />
                      {selectedBlog.readTime}
                    </div>

                    <h2
                      id="blog-modal-title"
                      className="text-2xl md:text-3xl font-bold text-white mb-6"
                    >
                      {selectedBlog.title}
                    </h2>

                    {selectedBlog.content.map((item, index) => (
                      <div key={index} className="mb-6">
                        <h3 className="text-lg font-semibold text-purple-300 mb-2">
                          {item.heading}
                        </h3>

                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};

export default Blog;
