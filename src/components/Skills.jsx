import { skillGroups } from "../data/profile";

const Skills = ({ darkMode }) => {
  return (
    <section
      id="skills"
      className="py-14 relative overflow-hidden"
    >
      <div className="container px-5 py-8 lg:py-18 mx-auto">
        <div className="text-center mb-14" data-aos="fade-up">
          <h1
            className="sm:text-4xl text-3xl lg:text-5xl font-bold title-font mb-4"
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
              Skills
            </span>
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}
          >
            Skills across Python, SAP ABAP, data analytics and web development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              data-aos="fade-up"
              data-aos-delay={gi * 120}
              style={{
                background: darkMode
                  ? "linear-gradient(to bottom right, #1f2937, #111827)"
                  : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
              className="p-6 rounded-2xl border hover:border-orange-500/50 transition-all duration-300"
            >
              <h3
                className="text-xl font-bold mb-5"
                style={{ color: darkMode ? "white" : "#1f2937" }}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <span
                      key={skill.name}
                      style={{
                        backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                        color: darkMode ? "#e5e7eb" : "#374151",
                      }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:-translate-y-1 transition-transform duration-300"
                    >
                      <Icon style={{ color: skill.color }} className="text-lg shrink-0" />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
              <div className="mt-6 pt-4 border-t" style={{ borderColor: darkMode ? "#374151" : "#d1d5db" }}>
                <div
                  className="h-1 w-1/3 rounded-full opacity-70"
                  style={{ background: "linear-gradient(to right, #f97316, #f59e0b)" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
