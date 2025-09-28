import React from "react";
import { FaCode, FaServer, FaBrain, FaTools, FaDatabase } from "react-icons/fa";

const skills = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Flutter",
    "Dart",
    "React",
    "Tailwind CSS",
    "Figma",
  ],
  Backend: [
    "Python",
    "Node.js",
    "Firebase (Auth, Firestore, Storage)",
    "PHP (Laravel)",
  ],
  Databases: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
  "AI/ML": ["TensorFlow", "Keras", "CNNs", "Scikit-learn", "Pandas"],
  Tools: ["Git", "GitHub", "VS Code", "Android Studio", "MikroTik"],
};

const SkillCategory = ({ title, skills, icon }) => (
  <div className="bg-gray-800 p-6 rounded-lg">
    <div className="flex items-center mb-4">
      <div className="text-primary mr-3">{icon}</div>
      <h3 className="text-xl font-bold text-light-text">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="bg-gray-700 text-gray-300 px-3 py-1 rounded-md text-sm"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900 text-light-text">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">My Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SkillCategory
            title="Frontend"
            skills={skills.Frontend}
            icon={<FaCode size={24} />}
          />
          <SkillCategory
            title="Backend"
            skills={skills.Backend}
            icon={<FaServer size={24} />}
          />
          <SkillCategory
            title="Databases"
            skills={skills.Databases}
            icon={<FaDatabase size={24} />}
          />
          <SkillCategory
            title="AI/Machine Learning"
            skills={skills["AI/ML"]}
            icon={<FaBrain size={24} />}
          />
          <SkillCategory
            title="Tools & Platforms"
            skills={skills.Tools}
            icon={<FaTools size={24} />}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
