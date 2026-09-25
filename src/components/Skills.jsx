import React from "react";
import { SkillsInfo } from "../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[8vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom"
    >
      <div className="text-center mb-14">
        <p className="text-[#8245ec] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
          Technologies I Work With
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          TECHNICAL SKILLS
        </h2>

        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-4 rounded-full"></div>

        <p className="text-gray-400 mt-5 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Technologies and tools I have used across full-stack web, mobile,
          backend, database and cloud-based software projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SkillsInfo.map((category) => (
          <Tilt
            key={category.title}
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            perspective={1200}
            scale={1.01}
            transitionSpeed={800}
          >
            <div className="h-full bg-[#0d0b1d]/90 backdrop-blur-md px-6 py-7 rounded-2xl border border-white/10 shadow-[0_0_25px_rgba(130,69,236,0.10)] hover:border-[#8245ec]/60 hover:shadow-[0_0_30px_rgba(130,69,236,0.22)] transition-all duration-300">
              
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {category.title}
                </h3>

                <span className="text-xs text-[#a78bfa] bg-[#8245ec]/10 border border-[#8245ec]/30 px-3 py-1 rounded-full">
                  {category.skills.length} Skills
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3 min-h-[52px] bg-[#131025] border border-gray-700/70 rounded-xl px-3 py-2 hover:border-[#8245ec] hover:bg-[#18132b] transition-all duration-300"
                  >
                    {skill.logo && (
                      <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={skill.logo}
                          alt={`${skill.name} logo`}
                          className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <span className="text-xs sm:text-sm text-gray-300 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Skills;