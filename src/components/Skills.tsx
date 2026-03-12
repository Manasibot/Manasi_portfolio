import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { skills } from "../data/portfolioData";
import * as Icons from "lucide-react";

const Skills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const { isDark } = useTheme();

  return (
    <section
      id="skills"
      className={`py-20 ${
        isDark
          ? "bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Skills & Technologies
          </h2>

          <p className={`${isDark ? "text-blue-200" : "text-blue-700"}`}>
            Hover over each skill to see proficiency levels
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
          {skills.map((skill) => {
            const Icon = (Icons as any)[skill.icon] || Icons.Code;

            return (
              <div
                key={skill.name}
                className="relative group"
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div
                  className={`p-6 rounded-xl transition-all duration-300 ${
                    hoveredSkill === skill.name
                      ? "scale-110"
                      : hoveredSkill
                      ? "opacity-40"
                      : ""
                  } ${
                    isDark
                      ? "bg-slate-800/50 border border-blue-500/20"
                      : "bg-white border border-blue-200"
                  }`}
                >
                  <div className="flex justify-center mb-3">
                    <Icon
                      size={40}
                      className={isDark ? "text-blue-400" : "text-blue-600"}
                    />
                  </div>

                  <p
                    className={`text-xs text-center font-medium ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {skill.name}
                  </p>
                </div>

                {hoveredSkill === skill.name && (
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-2 rounded-lg text-sm shadow-xl ${
                      isDark
                        ? "bg-slate-800 text-white"
                        : "bg-white text-slate-900"
                    }`}
                  >
                    <div>Proficiency: {skill.proficiency}%</div>
                    <div>Projects: {skill.projects}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
