import React from "react";
import image from "../../assets/WhatsApp_Image_2025-08-08_at_1.46.06_PM-removebg-preview.png";
import { motion as Motion } from "framer-motion";
import "./HeroImage.css";

const HeroImage = () => {
  return (
    <div className="flex justify-center items-center md:py-10">

      <Motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="hero-image-system group relative flex items-center justify-center w-[260px] h-[250px] md:w-[385px] md:h-[385px]"
      >

        {/* Background Glow */}
        <div className="hero-image-glow" />

        {/* Outer Orbit */}
        <div className="hero-orbit hero-orbit-outer">
          <span className="orbit-dot" />
        </div>

        {/* Inner Orbit */}
        <div className="hero-orbit hero-orbit-inner">
          <span className="orbit-dot" />
          <span className="orbit-dot orbit-dot-second" />
        </div>

        {/* Profile Image */}
        <img
          src={image}
          alt="Developer"
          className="hero-profile-image relative z-10 w-[76%] h-[76%] rounded-full object-cover"
        />

      </Motion.div>
    </div>
  );
};

export default HeroImage;