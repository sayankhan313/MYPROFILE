import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Tilt from "react-parallax-tilt";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import profileImage from "../assets/sayan.png";

const About = () => {
  const scrollToProjects = () => {
    const projects = document.getElementById("work");

    if (projects) {
      projects.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-[8vw] md:px-[7vw] lg:px-[9vw] xl:px-[11vw] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-[35%] left-[20%] w-[450px] h-[450px] bg-[#8245ec]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-14 xl:gap-20">
        
        {/* LEFT */}
        <div className="min-w-0 text-center lg:text-left order-2 lg:order-1">
          <p className="text-[#8245ec] text-lg sm:text-xl font-bold mb-4">
            Graduate Software Engineer
          </p>

          <h1 className="text-white font-bold leading-[1.05]">
            <span className="block text-4xl sm:text-5xl lg:text-5xl xl:text-6xl">
              Hi, I am
            </span>

            <span className="block text-5xl sm:text-6xl lg:text-6xl xl:text-7xl mt-2">
              Sayan Khan
            </span>
          </h1>

          {/* Typewriter */}
          <div className="mt-6 min-h-[72px] sm:min-h-[52px]">
            <h2 className="text-xl sm:text-2xl lg:text-[27px] xl:text-3xl font-semibold leading-snug">
              <span className="text-white">
                I am a{" "}
              </span>

              <span className="text-[#8245ec] break-words">
                <Typewriter
                  words={[
                    "Full-Stack Developer",
                    "Graduate Software Engineer",
                    "React / React Native Developer",
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={45}
                  delaySpeed={1800}
                />
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-base sm:text-lg leading-8 mt-5 max-w-xl mx-auto lg:mx-0">
            MSc Advanced Computer Science graduate with hands-on experience
            developing full-stack web and mobile applications using React,
            React Native, TypeScript, Node.js, Express.js, PostgreSQL and
            MongoDB. Experienced in building REST APIs, authentication and
            role-based systems through academic and independent software
            projects.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-9">
            <button
              onClick={scrollToProjects}
              className="group inline-flex items-center justify-center gap-2 min-w-[190px] bg-[#8245ec] hover:bg-[#7138d1] text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_0_25px_rgba(130,69,236,0.28)] transition-all duration-300 hover:-translate-y-0.5"
            >
              View Projects
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="/Sayan_Khan_CV.pdf"
              download="Sayan_Khan_CV.pdf"
              className="inline-flex items-center justify-center gap-2 min-w-[190px] border border-[#8245ec] hover:bg-[#8245ec]/10 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              <FiDownload />
              Download CV
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            scale={1.01}
            transitionSpeed={800}
            className="w-fit"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-5 bg-[#8245ec]/20 blur-[70px] rounded-full" />

              {/* Profile */}
              <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px] xl:w-[440px] xl:h-[440px] rounded-full border-[4px] border-[#8245ec] overflow-hidden shadow-[0_0_40px_rgba(130,69,236,0.30)]">
                <img
                  src={profileImage}
                  alt="Sayan Khan"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;