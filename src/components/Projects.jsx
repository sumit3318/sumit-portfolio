import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects, profile } from "../data/profile";

// Screenshots: put files in src/assets/projects/ named like the project's imageFile (e.g. salonease.png)
const shots = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });
const findShot = (name) => {
  const key = Object.keys(shots).find((k) => k.split("/").pop().replace(/\.[^.]+$/, "") === name);
  return key ? shots[key] : null;
};

const Projects = ({ darkMode }) => {
  return (
    <section
      id="projects"
      className="relative py-24"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10" data-aos="fade-up">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: darkMode ? "white" : "#1f2937" }}
          >
            My{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}>
            Completed projects, work in development and planned concepts
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const shot = findShot(project.imageFile);
            const Visual = project.visual;
            return (
              <div
                key={project.title}
                style={{
                  background: darkMode
                    ? "linear-gradient(to right, #1f2937, #111827)"
                    : "linear-gradient(to right, #ffffff, #f9fafb)",
                  borderColor: darkMode ? "#374151" : "#e5e7eb",
                }}
                className="group rounded-xl border duration-300 hover:border-orange-500/50 transition-all flex flex-col"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <div className="aspect-video overflow-hidden rounded-t-xl">
                  {shot ? (
                    <img
                      src={shot}
                      alt={project.title}
                      className="w-full h-full object-contain bg-black/10"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-orange-500/25 via-amber-500/10 to-transparent group-hover:scale-110 transition-transform duration-500">
                      <Visual className="text-6xl text-orange-500/80" />
                    </div>
                  )}
                </div>
                {shot && project.imageCaption && (
                  <p className="px-4 pt-2 text-xs" style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}>
                    {project.imageCaption}
                  </p>
                )}
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-xs font-medium text-orange-500 mb-2">{project.status || "Completed"}</span>
                  <h3 className="text-lg font-bold mb-2" style={{ color: darkMode ? "white" : "#1f2937" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}>
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                          color: darkMode ? "#d1d5db" : "#4b5563",
                        }}
                        className="px-2 py-1 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {(project.github || project.demo) && (
                    <div className="flex gap-2 mt-auto">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                            color: darkMode ? "#ffffff" : "#374151",
                          }}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm rounded-lg hover:opacity-90 transition-colors"
                        >
                          <FaGithub className="text-sm" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          style={{ background: "linear-gradient(to right, #f97316, #f59e0b)" }}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-white text-sm rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all"
                        >
                          <FaExternalLinkAlt className="text-sm" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            style={{ background: "linear-gradient(to right, #f97316, #f59e0b)" }}
            className="inline-flex items-center font-semibold gap-2 px-3 py-2 text-white text-sm rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all"
          >
            <FaGithub />
            <span>View All on GitHub</span>
            <FaExternalLinkAlt className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
