import React from "react";
import { education } from "../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[8vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <p className="text-[#8245ec] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
          Academic Background
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          EDUCATION
        </h2>

        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-4 rounded-full"></div>

        <p className="text-gray-400 mt-5 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          My academic journey has strengthened my foundation in computer
          science, software engineering and practical application development.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-6xl mx-auto">
        {/* Desktop Vertical Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8245ec] via-purple-400 to-transparent transform -translate-x-1/2"></div>

        {/* Mobile Vertical Line */}
        <div className="md:hidden absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8245ec] via-purple-400 to-transparent"></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex mb-14 md:mb-20 ${
              index % 2 === 0
                ? "md:justify-start"
                : "md:justify-end"
            }`}
          >
            {/* Centre Timeline Logo */}
            <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-16 h-16 bg-white border-4 border-[#8245ec] rounded-full items-center justify-center z-20 shadow-[0_0_25px_rgba(130,69,236,0.45)] overflow-hidden p-2">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Mobile Timeline Dot */}
            <div className="md:hidden absolute left-0 top-7 w-10 h-10 bg-white border-[3px] border-[#8245ec] rounded-full z-20 flex items-center justify-center overflow-hidden p-1">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Education Card */}
            <div
              className={`ml-14 md:ml-0 w-[calc(100%-3.5rem)] md:w-[44%] bg-[#0d0b1d]/95 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-7 shadow-[0_0_30px_rgba(130,69,236,0.12)] hover:border-[#8245ec]/60 hover:shadow-[0_0_35px_rgba(130,69,236,0.25)] transition-all duration-300 ${
                index % 2 === 0
                  ? "md:mr-auto"
                  : "md:ml-auto"
              }`}
            >
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-white rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2 border border-gray-700">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="text-[#a78bfa] text-sm sm:text-base font-medium mt-1">
                    {edu.school}
                  </p>

                  <span className="inline-block mt-3 text-xs sm:text-sm text-gray-300 bg-[#8245ec]/10 border border-[#8245ec]/30 px-3 py-1.5 rounded-full">
                    {edu.date}
                  </span>
                </div>
              </div>

              {/* Achievement / GPA */}
              {edu.highlight && (
                <div className="mt-6 bg-[#131025] border border-white/10 rounded-xl px-4 py-3">
                  <p className="text-sm">
                    <span className="text-gray-400">
                      {edu.highlightLabel}:{" "}
                    </span>

                    <span className="text-white font-semibold">
                      {edu.highlight}
                    </span>
                  </p>
                </div>
              )}

              {/* Description */}
              <p className="mt-5 text-gray-400 text-sm sm:text-[15px] leading-7">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;