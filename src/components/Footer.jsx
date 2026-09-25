import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUp, FiExternalLink } from "react-icons/fi";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navigation = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "work" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-[#050414] px-[7vw] md:px-[7vw] lg:px-[10vw] py-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute left-1/2 bottom-[-180px] -translate-x-1/2 w-[500px] h-[300px] bg-[#8245ec]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Top */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <button
              onClick={() => handleScroll("about")}
              className="text-xl font-semibold"
            >
              <span className="text-[#8245ec]">{"{"}</span>
              <span className="text-white">Sayan</span>
              <span className="text-[#8245ec]">/</span>
              <span className="text-white">Khan</span>
              <span className="text-[#8245ec]">{"}"}</span>
            </button>

            <p className="text-gray-400 text-sm leading-6 mt-3 max-w-md">
              Graduate Software Engineer focused on building reliable,
              user-focused full-stack web and mobile applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/sayankhan313"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 transition-all"
            >
              <FaGithub />
              GitHub
              <FiExternalLink size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/sayan-khan-1840b8316/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 transition-all"
            >
              <FaLinkedin />
              LinkedIn
              <FiExternalLink size={13} />
            </a>

            <button
              onClick={() => handleScroll("contact")}
              className="px-5 py-2.5 bg-[#8245ec] hover:bg-[#7138d1] text-white rounded-xl text-sm font-semibold transition-all"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="text-sm text-gray-500 hover:text-[#a78bfa] transition-colors"
              >
                {item.name}
              </button>
            ))}
          </nav>

          <button
            onClick={() => handleScroll("about")}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group"
          >
            Back to top

            <span className="w-8 h-8 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#8245ec]/60 group-hover:bg-[#8245ec]/10 transition-all">
              <FiArrowUp />
            </span>
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] text-center">
          <p className="text-xs sm:text-sm text-gray-600">
            © 2026 Sayan Khan. Built with React and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;