import React from "react";
import { experiences } from "../constants";
import { FaGithub } from "react-icons/fa";

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-[8vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2">
      <div className="text-center mb-14">
        <p className="text-[#8245ec] uppercase tracking-[0.25em] text-sm font-semibold mb-3">Professional Experience</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-5 text-base sm:text-lg max-w-3xl mx-auto">
          Practical development experience gained through internship work and real software projects.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {experiences.map((experience) => (
          <div key={experience.id} className="bg-[#0d0b1d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-[0_0_30px_rgba(130,69,236,0.12)] hover:border-[#8245ec]/50 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-white rounded-xl overflow-hidden flex items-center justify-center p-2 flex-shrink-0">
                  <img src={experience.img} alt={experience.company} className="w-full h-full object-contain" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{experience.role}</h3>
                  <p className="text-[#a78bfa] font-medium mt-1">{experience.company}</p>
                </div>
              </div>

              <span className="text-sm text-gray-300 bg-[#8245ec]/10 border border-[#8245ec]/30 px-4 py-2 rounded-full self-start sm:self-center">
                {experience.date}
              </span>
            </div>

            <p className="text-gray-400 leading-relaxed mt-6">{experience.desc}</p>

            {experience.projects && experience.projects.length > 0 && (
              <div className="mt-6">
                <h4 className="text-white font-semibold mb-3">Projects</h4>

                <div className="flex flex-wrap gap-3">
                  {experience.projects.map((project) => (
                    <a
                      key={project.name}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#131025] border border-gray-700 hover:border-[#8245ec] text-gray-300 hover:text-white px-4 py-2 rounded-xl text-sm transition-all duration-300"
                    >
                      <FaGithub />
                      {project.name}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Technologies</h4>

              <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span key={skill} className="bg-[#8245ec]/10 border border-[#8245ec]/30 text-[#c4b5fd] px-3 py-1.5 rounded-lg text-xs sm:text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;