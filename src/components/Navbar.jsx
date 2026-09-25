import React, { useEffect, useState } from "react";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = menuItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      let current = "about";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setIsOpen(false);

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-[6vw] md:px-[6vw] lg:px-[10vw] ${
        isScrolled
          ? "bg-[#050414]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_5px_30px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-[76px] flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleMenuItemClick("about")}
          className="group flex items-center font-semibold text-xl tracking-tight"
          aria-label="Go to About section"
        >
          <span className="text-[#8245ec] group-hover:text-[#a78bfa] transition-colors">
            {"{"}
          </span>

          <span className="text-white ml-1">
            Sayan
          </span>

          <span className="text-[#8245ec] mx-1">
            /
          </span>

          <span className="text-white">
            Khan
          </span>

          <span className="text-[#8245ec] group-hover:text-[#a78bfa] transition-colors">
            {"}"}
          </span>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full p-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  activeSection === item.id
                    ? "text-white bg-[#8245ec]/20"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {item.label}

                {activeSection === item.id && (
                  <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-1 h-1 bg-[#a78bfa] rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/sayankhan313"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 flex items-center justify-center text-gray-300 border border-white/10 rounded-xl hover:text-white hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 transition-all duration-300"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/sayan-khan-1840b8316/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 flex items-center justify-center text-gray-300 border border-white/10 rounded-xl hover:text-white hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 transition-all duration-300"
          >
            <FaLinkedin size={20} />
          </a>

          {/* CV Download */}
          <a
            href="/Sayan_Khan_CV.pdf"
            download="Sayan_Khan_CV.pdf"
            className="flex items-center gap-2 bg-[#8245ec] hover:bg-[#7138d1] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-[0_0_20px_rgba(130,69,236,0.25)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <FiDownload size={16} />
            Download CV
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-[#a78bfa]"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden max-w-7xl mx-auto pb-5">
          <div className="bg-[#0a0818]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-3">
            {/* Mobile Menu Links */}
            <div className="flex flex-col">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`text-left px-4 py-3 rounded-xl text-sm transition-all ${
                    activeSection === item.id
                      ? "text-white bg-[#8245ec]/15"
                      : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="h-px bg-white/10 my-3" />

            {/* Mobile Social + CV */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href="https://github.com/sayankhan313"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/10 rounded-xl py-2.5 text-gray-300 hover:text-white hover:border-[#8245ec]/50 transition-all"
              >
                <FaGithub />
                <span className="hidden sm:inline">
                  GitHub
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/sayan-khan-1840b8316/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/10 rounded-xl py-2.5 text-gray-300 hover:text-white hover:border-[#8245ec]/50 transition-all"
              >
                <FaLinkedin />
                <span className="hidden sm:inline">
                  LinkedIn
                </span>
              </a>

              <a
                href="/Sayan_Khan_CV.pdf"
                download="Sayan_Khan_CV.pdf"
                className="flex items-center justify-center gap-2 bg-[#8245ec] hover:bg-[#7138d1] rounded-xl py-2.5 text-white transition-all"
                aria-label="Download CV"
              >
                <FiDownload />

                <span className="hidden sm:inline">
                  CV
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;