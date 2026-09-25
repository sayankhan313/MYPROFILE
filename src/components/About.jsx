import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import profileImage from '../assets/sayan.png';

const About = () => {
  return (
    <section id="about" className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <p className="text-[#8245ec] text-lg sm:text-xl font-semibold mb-3">
            Graduate Software Engineer
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Sayan Khan
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight">
            <span className="text-white">I am a </span>
            <span className="text-[#8245ec]">
              <Typewriter
                words={[
                  'Graduate Software Engineer',
                  'Full-Stack Developer',
                  'React / React Native Developer'
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={45}
                delaySpeed={1800}
              />
            </span>
          </h3>

          <p className="text-base sm:text-lg text-gray-400 mb-8 mt-6 leading-relaxed">
            MSc Advanced Computer Science graduate with hands-on experience developing full-stack web and mobile applications using React, React Native, TypeScript, Node.js, Express.js, PostgreSQL and MongoDB. Experienced in building REST APIs, authentication and role-based systems through academic and independent software projects.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
            <a
              href="#work"
              className="inline-block text-white py-3 px-7 rounded-full text-base sm:text-lg font-semibold transition duration-300 transform hover:scale-105 bg-[#8245ec] hover:bg-[#7138d4]"
            >
              VIEW PROJECTS
            </a>

            <a
              href="/Sayan_Khan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-white py-3 px-7 rounded-full text-base sm:text-lg font-semibold border border-[#8245ec] transition duration-300 transform hover:scale-105 hover:bg-[#8245ec]/20"
            >
              DOWNLOAD CV
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[28rem] md:h-[28rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            scale={1.03}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Sayan Khan"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;