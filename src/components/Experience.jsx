import { FaBriefcase, FaGraduationCap, FaTrophy } from "react-icons/fa";
import { experience, education, highlights } from "../data/profile";

const Timeline = ({ items, icon: Icon, darkMode }) => (
  <div className="space-y-5">
    {items.map((item) => (
      <div
        key={item.title + item.org}
        style={{
          background: darkMode
            ? "linear-gradient(to bottom right, #1f2937, #111827)"
            : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
          borderColor: darkMode ? "#374151" : "#e5e7eb",
        }}
        className="p-5 rounded-xl border hover:border-orange-500/50 transition-all duration-300 flex gap-4"
      >
        <div className="w-10 h-10 shrink-0 rounded-lg bg-orange-500/15 flex items-center justify-center">
          <Icon className="text-orange-500" />
        </div>
        <div>
          <h3 className="font-bold" style={{ color: darkMode ? "white" : "#1f2937" }}>{item.title}</h3>
          <p className="text-sm text-orange-500 font-medium">{item.org}</p>
          {item.period && (
            <p className="text-xs mt-1" style={{ color: darkMode ? "#9ca3af" : "#6b7280" }}>{item.period}</p>
          )}
          {item.points.length > 0 && (
            <ul className="mt-2 text-sm list-disc ml-4 space-y-1" style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}>
              {item.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          )}
        </div>
      </div>
    ))}
  </div>
);

const Experience = ({ darkMode }) => {
  const heading = { color: darkMode ? "white" : "#1f2937" };
  return (
    <section
      id="experience"
      className="py-20"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={heading}>
            Experience &{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Education
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div data-aos="fade-right">
            <h3 className="text-xl font-bold mb-5" style={heading}>Experience</h3>
            <Timeline items={experience} icon={FaBriefcase} darkMode={darkMode} />
          </div>
          <div data-aos="fade-left">
            <h3 className="text-xl font-bold mb-5" style={heading}>Education</h3>
            <Timeline items={education} icon={FaGraduationCap} darkMode={darkMode} />
            <h3 className="text-xl font-bold mt-10 mb-5" style={heading}>Achievements & Activities</h3>
            <ul className="space-y-3">
              {highlights.map((h) => (
                <li key={h.text} className="flex items-start gap-3 text-sm" style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}>
                  <FaTrophy className="text-orange-500 mt-0.5 shrink-0" />
                  {h.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
