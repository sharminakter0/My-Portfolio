
import React from "react";
import HeroText from "./HeroText";
import HeroImage from "./HeroImage";
import HeroTechBackground from "./HeroTechBackground";


const HeroMain = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden  md:pt-1 "
    >
      {/* Technology Animation */}
      <HeroTechBackground/>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl md:w-[92%] w-[90%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] items-center gap-5     md:gap-12">

          <div className="order-2 lg:order-1">
            <HeroText />
          </div>

          <div className="order-1 lg:order-2">
            <HeroImage />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroMain;
