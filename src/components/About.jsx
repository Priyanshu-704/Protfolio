import React from 'react';
import mainImg from "../assets/main.jpg"

const About = () => {
  const downloadResume = () => {
    const resumeUrl = "https://drive.google.com/file/d/1fJsfoSfLn39tfz1w3PPy1aOlp0nebgk7/view?usp=drive_link";
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = "Priyanshu_Maheshwari_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="section-shell py-10 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel overflow-hidden p-4">
          <img
            src={mainImg}
            alt="Priyanshu Maheshwari working portrait"
            className="h-full min-h-[320px] w-full rounded-[1.75rem] object-cover object-top"
          />
        </div>
        <div className="glass-panel p-6 sm:p-8">
          <span className="section-kicker">About Me</span>
          <h2 className="section-title text-balance">Frontend-focused MERN developer shipping real product work.</h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-slate-300">
            <p>
              I am a passionate <strong className="text-white">MERN Stack Developer</strong> currently working as an <strong className="text-white">Associate Web Developer</strong> at <strong className="text-white">Decipher Zone Technologies Private Limited</strong>, where I build scalable admin dashboards and customer-facing web experiences.
            </p>
            <p>
              With an <strong className="text-white">MCA from VIT Bhopal</strong> and hands-on production experience, I work across React.js, TypeScript, Redux Toolkit, Node.js, Express.js, MongoDB, Tailwind CSS, and Material UI to deliver fast, polished, and maintainable products.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Name', 'Priyanshu Maheshwari'],
              ['Education', 'MCA, VIT Bhopal, 8.54 GPA'],
              ['Position', 'Associate Web Developer'],
              ['Company', 'Decipher Zone Technologies Pvt. Ltd.'],
              ['Location', 'Jaipur, Rajasthan, India'],
              ['Specialty', 'React, TypeScript, Node.js, REST APIs'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{label}</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{value}</p>
              </div>
            ))}
          </div>

          <button
            className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            onClick={downloadResume}
          >
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
