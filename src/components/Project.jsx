import React, { useState } from "react";
import { projects } from "../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cardImageIndices, setCardImageIndices] = useState({});

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0); // Reset to first image when opening modal
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const handlePrevImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex((prev) => 
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const handleDotClick = (index) => {
    setCurrentImageIndex(index);
  };

  const handleCardPrevImage = (projectId, e) => {
    e.stopPropagation(); // Prevent modal from opening
    const project = projects.find(p => p.id === projectId);
    if (project && project.images) {
      setCardImageIndices(prev => ({
        ...prev,
        [projectId]: prev[projectId] === 0 || prev[projectId] === undefined 
          ? project.images.length - 1 
          : prev[projectId] - 1
      }));
    }
  };

  const handleCardNextImage = (projectId, e) => {
    e.stopPropagation(); // Prevent modal from opening
    const project = projects.find(p => p.id === projectId);
    if (project && project.images) {
      setCardImageIndices(prev => ({
        ...prev,
        [projectId]: prev[projectId] === project.images.length - 1 || prev[projectId] === undefined
          ? 0 
          : (prev[projectId] || 0) + 1
      }));
    }
  };

  const handleCardDotClick = (projectId, index, e) => {
    e.stopPropagation(); // Prevent modal from opening
    setCardImageIndices(prev => ({
      ...prev,
      [projectId]: index
    }));
  };

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300 group"
          >
            <div className="p-4 relative">
              {project.images && project.images.length > 0 ? (
                <div className="relative">
                  <img
                    src={project.images[cardImageIndices[project.id] || 0]}
                    alt={`${project.title} - Image ${(cardImageIndices[project.id] || 0) + 1}`}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  
                  {/* Navigation Arrows for Card */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => handleCardPrevImage(project.id, e)}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
                      >
                        &#8249;
                      </button>
                      <button
                        onClick={(e) => handleCardNextImage(project.id, e)}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
                      >
                        &#8250;
                      </button>
                    </>
                  )}
                  
                  {/* Dots Indicator for Card */}
                  {project.images.length > 1 && (
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                      {project.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={(e) => handleCardDotClick(project.id, index, e)}
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                            index === (cardImageIndices[project.id] || 0)
                              ? 'bg-purple-500 w-4' 
                              : 'bg-white bg-opacity-60 hover:bg-opacity-80'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
              )}
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4 relative">
                {selectedProject.images && selectedProject.images.length > 0 ? (
                  <div className="relative w-full max-w-2xl">
                    <img
                      src={selectedProject.images[currentImageIndex]}
                      alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                      className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl mx-auto"
                    />
                    
                    {/* Navigation Arrows */}
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200"
                        >
                          &#8249;
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200"
                        >
                          &#8250;
                        </button>
                      </>
                    )}
                    
                    {/* Dots Indicator */}
                    {selectedProject.images.length > 1 && (
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {selectedProject.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${
                              index === currentImageIndex 
                                ? 'bg-purple-500 w-6' 
                                : 'bg-gray-400 hover:bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                  />
                )}
              </div>
              <div className="lg:p-8 p-6 pt-12">
                <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;