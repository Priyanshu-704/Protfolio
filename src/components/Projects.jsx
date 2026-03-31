import React from 'react';
import eCommerceImg from "../assets/Ecommerce.jpeg"
import socialImg from "../assets/Social.jpeg"
import recipeImg from "../assets/Recipe.jpeg"
import portfolioImg from "../assets/portfolio.jpeg"
import taskManagementImg from "../assets/task management.jpeg"
import weatherImg from "../assets/weather.jpeg"

const Projects = () => {
  const projectsData = [
    {
      image: eCommerceImg,
      title: "E-commerce Platform",
      description: "A full-featured e-commerce platform with product listings, cart functionality, and user authentication.",
      technologies: ["React", "Node.js", "MongoDB", "Redux"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    },
    {
      image: taskManagementImg,
      title: "Task Management App",
      description: "A productivity application for managing tasks with drag-and-drop functionality and real-time updates.",
      technologies: ["React", "Firebase", "Material UI"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    },
    {
      image: weatherImg,
      title: "Weather Dashboard",
      description: "Real-time weather application with forecast data visualization and location-based services.",
      technologies: ["JavaScript", "API Integration", "CSS3"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    },
    {
      image: socialImg,
      title: "Social Media Dashboard",
      description: "A social media analytics dashboard with data visualization and user engagement metrics.",
      technologies: ["React", "Chart.js", "Express"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    },
    {
      image: portfolioImg,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing skills, projects, and contact information.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    },
    {
      image: recipeImg,
      title: "Recipe Finder",
      description: "An application to search, filter, and save recipes with nutritional information.",
      technologies: ["React", "API Integration", "Tailwind CSS"],
      siteLink: "#",
      codeLink: "#",
      status: "Personal Project"
    }
  ];

  return (
    <section id="projects" className="section-shell py-10 sm:py-16">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <span className="section-kicker">Projects</span>
          <h2 className="section-title">Selected personal builds and practice work.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
          These are my personal and practice projects. The professional product
          work from your resume has been added above in the experience section,
          while these original project cards are kept here.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projectsData.map((project, index) => (
            <article key={index} className="glass-panel overflow-hidden">
              <div className="aspect-[16/11] overflow-hidden">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">{project.status}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100">{tech}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={project.siteLink} target="_blank" rel="noopener noreferrer" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Live</a>
                  <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:bg-white/5">GitHub Repo</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
