import React, { useEffect, useState } from "react";
import { projects } from "../constants";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiX,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cardImageIndices, setCardImageIndices] = useState({});

  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = "hidden";
  };

  const closeProject = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = "auto";
  };

  const previousModalImage = () => {
    if (!selectedProject?.images?.length) return;

    setCurrentImageIndex((previous) =>
      previous === 0
        ? selectedProject.images.length - 1
        : previous - 1
    );
  };

  const nextModalImage = () => {
    if (!selectedProject?.images?.length) return;

    setCurrentImageIndex((previous) =>
      previous === selectedProject.images.length - 1
        ? 0
        : previous + 1
    );
  };

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (!selectedProject) return;

      if (event.key === "Escape") closeProject();
      if (event.key === "ArrowLeft") previousModalImage();
      if (event.key === "ArrowRight") nextModalImage();
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  const previousCardImage = (project, event) => {
    event.stopPropagation();

    const current = cardImageIndices[project.id] || 0;

    setCardImageIndices((previous) => ({
      ...previous,
      [project.id]:
        current === 0
          ? project.images.length - 1
          : current - 1,
    }));
  };

  const nextCardImage = (project, event) => {
    event.stopPropagation();

    const current = cardImageIndices[project.id] || 0;

    setCardImageIndices((previous) => ({
      ...previous,
      [project.id]:
        current === project.images.length - 1
          ? 0
          : current + 1,
    }));
  };

  const selectCardImage = (projectId, index, event) => {
    event.stopPropagation();

    setCardImageIndices((previous) => ({
      ...previous,
      [projectId]: index,
    }));
  };

  const ProjectLinks = ({ project, fullWidth = false }) => (
    <div
      className={`flex flex-wrap gap-3 ${fullWidth ? "mt-8" : "mt-auto pt-6"}`}
      onClick={(event) => event.stopPropagation()}
    >
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#151126] border border-white/10 rounded-xl text-sm text-gray-300 hover:text-white hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 transition-all duration-300"
        >
          <FaGithub size={17} />
          GitHub
        </a>
      )}

      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#8245ec] hover:bg-[#7138d1] rounded-xl text-sm text-white font-semibold shadow-[0_0_22px_rgba(130,69,236,0.25)] transition-all duration-300"
        >
          <FiExternalLink size={16} />
          Live Demo
        </a>
      )}

      {project.release && (
        <a
          href={project.release}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#8245ec] hover:bg-[#7138d1] rounded-xl text-sm text-white font-semibold shadow-[0_0_22px_rgba(130,69,236,0.25)] transition-all duration-300"
        >
          <FiExternalLink size={16} />
          Android Release
        </a>
      )}
    </div>
  );

  return (
    <section
      id="work"
      className="relative py-24 px-[8vw] md:px-[7vw] lg:px-[12vw] font-sans overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-[#8245ec]/5 blur-[170px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#8245ec] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
            Selected Work
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            PROJECTS
          </h2>

          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-4 rounded-full" />

          <p className="text-gray-400 mt-5 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            A selection of projects demonstrating my experience across
            full-stack web, mobile development, backend engineering,
            databases, cloud integrations and machine learning.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {projects.map((project, index) => {
            const imageIndex = cardImageIndices[project.id] || 0;
            const currentImage =
              project.images?.[imageIndex] || project.image;

            return (
              <article
                key={project.id}
                onClick={() => openProject(project)}
                className={`group relative flex flex-col bg-[#0d0b1d]/95 backdrop-blur-xl rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                  project.featured
                    ? "border border-[#8245ec]/40 shadow-[0_0_40px_rgba(130,69,236,0.14)] hover:shadow-[0_0_50px_rgba(130,69,236,0.22)]"
                    : "border border-white/10 shadow-[0_0_30px_rgba(130,69,236,0.07)] hover:border-[#8245ec]/40"
                }`}
              >
                {/* Image */}
                <div className="p-3 sm:p-4 pb-0">
                  <div className="relative h-[235px] sm:h-[300px] bg-[#05040d] rounded-2xl overflow-hidden border border-white/[0.07]">

                    {currentImage && (
                      <img
                        src={currentImage}
                        alt={`${project.title} preview`}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

                    {/* Number */}
                    <span className="absolute top-4 left-4 px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-xs text-gray-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Featured */}
                    {project.featured && (
                      <span className="absolute top-4 left-[68px] px-3 py-1.5 bg-[#8245ec]/80 backdrop-blur-md rounded-full text-[10px] uppercase tracking-wider text-white font-semibold">
                        Featured
                      </span>
                    )}

                    {/* Details indicator */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all">
                      <FiArrowUpRight size={18} />
                    </div>

                    {/* Card arrows */}
                    {project.images?.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(event) =>
                            previousCardImage(project, event)
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-[#8245ec] transition-all"
                          aria-label="Previous screenshot"
                        >
                          <FiChevronLeft size={21} />
                        </button>

                        <button
                          type="button"
                          onClick={(event) =>
                            nextCardImage(project, event)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-[#8245ec] transition-all"
                          aria-label="Next screenshot"
                        >
                          <FiChevronRight size={21} />
                        </button>
                      </>
                    )}

                    {/* Counter */}
                    {project.images?.length > 1 && (
                      <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/65 border border-white/10 backdrop-blur-md rounded-full text-xs text-gray-300">
                        {imageIndex + 1} / {project.images.length}
                      </span>
                    )}

                    {/* Dots */}
                    {project.images?.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                        {project.images.map((_, dotIndex) => (
                          <button
                            type="button"
                            key={dotIndex}
                            onClick={(event) =>
                              selectCardImage(
                                project.id,
                                dotIndex,
                                event
                              )
                            }
                            aria-label={`Screenshot ${dotIndex + 1}`}
                            className={`h-1.5 rounded-full transition-all ${
                              dotIndex === imageIndex
                                ? "w-5 bg-[#a78bfa]"
                                : "w-1.5 bg-white/40 hover:bg-white"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">

                  {project.subtitle && (
                    <p className="text-[#a78bfa] text-xs sm:text-sm font-semibold uppercase tracking-wide mb-2">
                      {project.subtitle}
                    </p>
                  )}

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#c4b5fd] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm sm:text-[15px] leading-7 mt-4 line-clamp-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tags?.slice(0, 7).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1.5 bg-[#151126] border border-white/10 rounded-lg text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}

                    {project.tags?.length > 7 && (
                      <span className="px-2.5 py-1.5 bg-[#8245ec]/10 border border-[#8245ec]/20 rounded-lg text-xs text-[#c4b5fd]">
                        +{project.tags.length - 7}
                      </span>
                    )}
                  </div>

                  {/* View details */}
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-[#a78bfa] mt-5 w-fit group/details"
                  >
                    View project details
                    <FiArrowUpRight className="group-hover/details:translate-x-1 group-hover/details:-translate-y-1 transition-transform" />
                  </button>

                  <ProjectLinks project={project} />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={closeProject}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#0a0817] border border-white/10 rounded-3xl shadow-[0_0_70px_rgba(130,69,236,0.25)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeProject}
              className="absolute top-4 right-4 z-30 w-10 h-10 bg-black/65 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-gray-300 hover:bg-[#8245ec] hover:text-white transition-all"
              aria-label="Close project"
            >
              <FiX size={21} />
            </button>

            {/* Image */}
            <div className="p-3 sm:p-5">
              <div className="relative min-h-[220px] bg-[#05040d] border border-white/[0.07] rounded-2xl overflow-hidden">
                <img
                  src={
                    selectedProject.images?.length
                      ? selectedProject.images[currentImageIndex]
                      : selectedProject.image
                  }
                  alt={`${selectedProject.title} screenshot`}
                  className="w-full max-h-[560px] object-contain mx-auto"
                />

                {selectedProject.images?.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={previousModalImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/65 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#8245ec] transition-all"
                    >
                      <FiChevronLeft size={25} />
                    </button>

                    <button
                      type="button"
                      onClick={nextModalImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/65 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#8245ec] transition-all"
                    >
                      <FiChevronRight size={25} />
                    </button>

                    <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/70 border border-white/10 rounded-full text-xs text-gray-300">
                      {currentImageIndex + 1} /{" "}
                      {selectedProject.images.length}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Modal dots */}
            {selectedProject.images?.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2 px-5 pt-1">
                {selectedProject.images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentImageIndex
                        ? "w-7 bg-[#8245ec]"
                        : "w-2 bg-gray-700 hover:bg-gray-500"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Details */}
            <div className="p-6 sm:p-9">

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  {selectedProject.subtitle && (
                    <p className="text-[#a78bfa] text-sm font-semibold uppercase tracking-wide mb-2">
                      {selectedProject.subtitle}
                    </p>
                  )}

                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                {selectedProject.featured && (
                  <span className="self-start px-3 py-1.5 text-xs uppercase tracking-wider text-[#c4b5fd] bg-[#8245ec]/10 border border-[#8245ec]/30 rounded-full">
                    Featured Project
                  </span>
                )}
              </div>

              <p className="mt-5 text-gray-400 leading-7">
                {selectedProject.description}
              </p>

              {/* Highlights */}
              {selectedProject.highlights?.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-white font-semibold mb-4">
                    Key Highlights
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex gap-3 p-4 bg-[#131025] border border-white/10 rounded-xl"
                      >
                        <span className="w-1.5 h-1.5 mt-2 rounded-full bg-[#8245ec] flex-shrink-0" />

                        <p className="text-sm text-gray-400 leading-6">
                          {highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-8">
                <h4 className="text-white font-semibold mb-4">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-[#8245ec]/10 border border-[#8245ec]/20 rounded-lg text-xs sm:text-sm text-[#c4b5fd]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ProjectLinks
                project={selectedProject}
                fullWidth
              />

              <p className="text-xs text-gray-600 mt-7">
                Tip: use the left and right arrow keys to browse screenshots.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;