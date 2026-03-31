import React from "react";

const Journey = () => {
  const timelineData = [
    {
      date: "2020 - July 2023",
      icon: "fas fa-graduation-cap",
      title: "Bachelor's Degree",
      description:
        "Completed BCA from University Commerce College, Rajasthan University, Jaipur and built a strong foundation in programming and software fundamentals.",
    },
    {
      date: "2023 - July 2025",
      icon: "fas fa-user-graduate",
      title: "Master's Degree",
      description:
        "Earned MCA from Vellore Institute of Technology, Bhopal with an 8.54 GPA, deepening my skills in software development and modern web technologies.",
    },
    {
      date: "March 2025 - Present",
      icon: "fas fa-laptop-code",
      title: "Associate Web Developer",
      description:
        "Developing and maintaining production-grade web applications at Decipher Zone Technologies using React.js, TypeScript, Redux Toolkit, Node.js, Express.js, REST APIs, RBAC, and scalable UI architecture.",
    },
    {
      date: "Next Goal",
      icon: "fas fa-rocket",
      title: "What's Next?",
      description:
        "Continuing to grow as a strong full-stack product engineer by shipping reliable applications, improving system quality, and taking on deeper technical ownership.",
    },
  ];

  const experienceProjects = [
    {
      title: "RBSPL Biomass Admin Panel",
      stack: ["React.js", "TypeScript", "Tailwind CSS"],
      summary:
        "Built a production-grade admin dashboard for biomass operations management with modules for plant management, stock inventory, attendance, and user workflows.",
      liveUrl: "https://app-rbspl-admin-dev.azurewebsites.net/",
    },
    {
      title: "DZ-Quick Bite",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      summary:
        "Developing a QR-based table ordering system with customer ordering flows, menu and table management, order lifecycle handling, and secure dining session mapping.",
      liveUrl: "https://jdev.decipherzone.com/internal/dz-quick-bite",
    },
    {
      title: "HRMS",
      stack: ["React.js", "Redux Toolkit", "Formik", "MUI", "Axios"],
      summary:
        "Delivered multiple HRMS modules including onboarding, academic details, and document workflows with reusable UI patterns and REST API integration.",
      liveUrl: "https://jdev.decipherzone.com/internal/hrms",
    },
  ];

  return (
    <section id="journey" className="section-shell py-10 sm:py-16">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <span className="section-kicker">Journey</span>
          <h2 className="section-title">Education, growth, and professional delivery.</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {timelineData.map((item, index) => (
            <div key={index} className="glass-panel p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                  <i className={item.icon}></i>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{item.date}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <div className="max-w-3xl">
            <p className="section-kicker">Work Experience Highlights</p>
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">Professional projects delivered at Decipher Zone Technologies.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              These professional builds are added as experience, while the old
              personal projects remain in the projects section below. Each card
              includes the live product URL you shared.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {experienceProjects.map((project) => (
              <article key={project.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-[0_10px_40px_rgba(2,6,23,0.28)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    Professional Project
                  </span>
                </div>
                <h4 className="mt-4 text-xl font-semibold text-white">{project.title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                >
                  Open live project
                  <i className="fas fa-arrow-up-right-from-square text-xs"></i>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
