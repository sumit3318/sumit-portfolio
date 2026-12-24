import { useEffect, useRef, useState } from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";

import { projects, profile } from "../data/profile";

const publicProjectLinks = {
  SalonEase: {
    github: "https://github.com/sumit3318/prebooking-salon-app-main",
  },
  "Restaurant Analytics Dashboard": {
    github: "https://github.com/sumit3318/Zomato_2024",
  },
  "Vendor Performance Tracker": {
    github: "https://github.com/sumit3318/VENDOR_PERFORMANCE.",
  },
  "Customer Behavior Analysis": {
    github: "https://github.com/sumit3318/customer-behavior-analysis-powerbi",
  },
  "Student Management System (Python)": {
    github: "https://github.com/sumit3318/Student_managment",
    githubLabel: "View Django Rebuild",
  },
  "Student Management System (SAP ABAP)": {
    github: "https://github.com/sumit3318/Student-Info-Management-and-Ranking-System-main",
  },
};

const shots = import.meta.glob(
  "../assets/projects/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
);

const findShot = (name) => {
  const key = Object.keys(shots).find(
    (k) => k.split("/").pop().replace(/\.[^.]+$/, "") === name
  );

  return key ? shots[key] : null;
};

const Projects = ({ darkMode }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  const textColor = darkMode ? "#ffffff" : "#1f2937";
  const mutedColor = darkMode ? "#d1d5db" : "#6b7280";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  const closeProject = () => {
    dialogRef.current?.close();
  };

  const openProject = (project) => {
    const links = publicProjectLinks[project.title] || {};

    setSelectedProject({
      ...project,
      github: project.github || links.github || "",
      githubLabel: links.githubLabel || "View Source Code",
    });
  };

  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto px-4">

        {/* Heading */}

        <div className="text-center mb-10" data-aos="fade-up">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: textColor }}
          >
            My <span className="text-orange-500">Projects</span>
          </h2>

          <p style={{ color: mutedColor }}>
            Explore my projects, technologies and practical work.
          </p>
        </div>

        {/* Project Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 max-w-6xl mx-auto">

          {projects.map((project, index) => {
            const shot = findShot(project.imageFile);
            const Visual = project.visual;
            const status = project.status || "Completed";

            const isCompleted =
              status === "Completed" ||
              status === "Final-year project";

            return (
              <article
                key={project.title}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
                className={`relative group rounded-xl border overflow-hidden flex flex-col transition-all duration-300 ${
                  isCompleted
                    ? "hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer"
                    : ""
                }`}
                style={{
                  background: darkMode
                    ? "linear-gradient(135deg, #1f2937, #111827)"
                    : "#ffffff",
                  borderColor: darkMode ? "#374151" : "#e5e7eb",
                }}
              >

                {/* Project Image */}

                <div className="aspect-video overflow-hidden">
                  {shot ? (
                    <img
                      src={shot}
                      alt={project.title}
                      className="w-full h-full object-contain bg-black/10 transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-orange-500/10">
                      <Visual className="text-6xl text-orange-500" />
                    </div>
                  )}
                </div>

                {shot && project.imageCaption && (
                  <p
                    className="px-4 pt-2 text-xs"
                    style={{ color: mutedColor }}
                  >
                    {project.imageCaption}
                  </p>
                )}

                {/* Card Content */}

                <div className="p-5 flex flex-col flex-1">

                  <span className="text-xs font-semibold text-orange-500 mb-2">
                    {status}
                  </span>

                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ color: textColor }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: mutedColor }}
                  >
                    {project.desc}
                  </p>

                  {/* Technologies */}

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-full text-xs"
                        style={{
                          color: mutedColor,
                          background: darkMode
                            ? "#374151"
                            : "#f3f4f6",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isCompleted ? (
                    <>
                      <span className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-orange-500 text-white py-3 text-sm font-semibold">
                        View Project <FaArrowRight />
                      </span>

                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        aria-label={`View ${project.title}`}
                        className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:outline-orange-500"
                      />
                    </>
                  ) : (
                    <span
                      className="mt-auto text-center py-3 text-sm"
                      style={{ color: mutedColor }}
                    >
                      {status === "Planned"
                        ? "Planned Project"
                        : "Currently in Development"}
                    </span>
                  )}

                </div>
              </article>
            );
          })}

        </div>

        {/* GitHub */}

        <div className="text-center">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg"
          >
            <FaGithub />
            View All on GitHub
            <FaExternalLinkAlt />
          </a>
        </div>

      </div>

      {/* Project Details Popup */}

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProject();
          }
        }}
        aria-labelledby="project-dialog-title"
        className="fixed inset-0 m-auto w-[min(92vw,720px)] max-h-[88vh] overflow-y-auto rounded-2xl border p-0 shadow-2xl backdrop:bg-black/75"
        style={{
          background: darkMode ? "#111827" : "#ffffff",
          borderColor: darkMode ? "#374151" : "#e5e7eb",
          color: textColor,
        }}
      >
        {selectedProject && (
          <div className="p-6 sm:p-8">

            <button
              type="button"
              onClick={closeProject}
              aria-label="Close project details"
              className="block ml-auto mb-4 p-2 rounded-full hover:bg-orange-500/20"
            >
              <FaTimes />
            </button>

            <span className="text-sm font-semibold text-orange-500">
              {selectedProject.status || "Completed"}
            </span>

            <h2
              id="project-dialog-title"
              className="text-2xl sm:text-3xl font-bold mt-2 mb-5"
            >
              {selectedProject.title}
            </h2>

            {findShot(selectedProject.imageFile) && (
              <div className="mb-6">
                <img
                  src={findShot(selectedProject.imageFile)}
                  alt={selectedProject.title}
                  className="w-full rounded-xl object-contain"
                />

                {selectedProject.imageCaption && (
                  <p
                    className="mt-2 text-xs"
                    style={{ color: mutedColor }}
                  >
                    {selectedProject.imageCaption}
                  </p>
                )}
              </div>
            )}

            <h3 className="text-lg font-bold mb-2">
              Project Overview
            </h3>

            <p
              className="leading-relaxed mb-6"
              style={{ color: mutedColor }}
            >
              {selectedProject.desc}
            </p>

            <h3 className="text-lg font-bold mb-3">
              Technologies Used
            </h3>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-orange-500/10 text-orange-500 px-3 py-2 rounded-lg text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live Demo and Source Code */}

            <div className="flex flex-col sm:flex-row gap-3">

              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex justify-center items-center gap-2 bg-orange-500 text-white py-3 rounded-lg"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              )}

              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex justify-center items-center gap-2 bg-gray-700 text-white py-3 rounded-lg"
                >
                  <FaGithub />
                  {selectedProject.githubLabel}
                </a>
              )}

            </div>

            {!selectedProject.demo && (
              <p
                className="text-sm mt-4"
                style={{ color: mutedColor }}
              >
                Public live demo is currently unavailable.
              </p>
            )}

          </div>
        )}
      </dialog>
    </section>
  );
};

export default Projects;
