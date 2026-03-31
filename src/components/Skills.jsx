import React, { useState } from "react";

const Skills = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSkill, setCurrentSkill] = useState(null);

  const skillsData = {
    react: {
      title: "React.js",
      description:
        "I build modular, production-ready interfaces in React.js with reusable components, scalable state patterns, and responsive user experiences.",
    },
    nextjs: {
      title: "Next.js",
      description:
        "I use Next.js to create fast, modern web applications with strong routing patterns, optimized rendering, and clean project structure.",
    },
    typescript: {
      title: "TypeScript",
      description:
        "TypeScript helps me build safer, more maintainable frontends and APIs with better developer experience and fewer runtime issues.",
    },
    javascript: {
      title: "JavaScript",
      description:
        "I work with modern JavaScript features to build interactive experiences, connect APIs, and keep code readable and maintainable.",
    },
    nodejs: {
      title: "Node.js",
      description:
        "I use Node.js to develop backend services, business logic, and REST APIs that support real-world product workflows.",
    },
    express: {
      title: "Express.js",
      description:
        "I build RESTful APIs and backend middleware in Express.js for CRUD operations, authentication flows, and frontend-backend communication.",
    },
    mongodb: {
      title: "MongoDB",
      description:
        "I design collections, queries, and data models in MongoDB to support application performance and maintainability.",
    },
    redux: {
      title: "Redux Toolkit",
      description:
        "I use Redux Toolkit for predictable global state, async data handling, and clean state architecture in larger React applications.",
    },
    tailwindcss: {
      title: "Tailwind CSS",
      description:
        "I use Tailwind CSS to build fast, consistent interfaces with utility-driven styling and scalable design systems.",
    },
    materialui: {
      title: "Material UI",
      description:
        "I create polished admin panels and form-heavy interfaces with MUI components, theming, and accessible UI patterns.",
    },
    postman: {
      title: "Postman",
      description:
        "I use Postman to test APIs, validate payloads, debug endpoints, and improve collaboration between frontend and backend work.",
    },
    git: {
      title: "Git",
      description:
        "I use Git for version control, collaboration, and maintaining clean delivery workflows while building product features.",
    },
  };

  const showSkillInfo = (skillId) => {
    setCurrentSkill(skillsData[skillId]);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <section id="skills" className="section-shell py-10 sm:py-16">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <span className="section-kicker">Skills</span>
          <h2 className="section-title">Tools I use to build modern product experiences.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
          These are the tools and technologies I use in real projects. Click a
          skill to see how it fits into my day-to-day development work.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Object.keys(skillsData).map((skillId) => (
            <button
              key={skillId}
              type="button"
              className="glass-panel flex items-center gap-4 p-4 text-left transition hover:-translate-y-1 hover:border-cyan-300/30"
              onClick={() => showSkillInfo(skillId)}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70">
                <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skillId}/${skillId}-original.svg`}
                  alt={skillsData[skillId].title}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <div className="text-base font-semibold text-white">{skillsData[skillId].title}</div>
                <div className="mt-1 text-sm text-slate-400">Tap for details</div>
              </div>
            </button>
          ))}
        </div>

        {modalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 px-4" id="skillModal" onClick={closeModal}>
            <div className="glass-panel w-full max-w-xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="ml-auto block text-2xl text-slate-400 transition hover:text-white" onClick={closeModal}>
                &times;
              </button>
              <div id="modalContent">
                <h3 className="text-2xl font-semibold text-white">{currentSkill.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{currentSkill.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
