import React, { useEffect } from "react";
import mainImg from "../assets/main.jpg";

const Hero = () => {
  useEffect(() => {
    const texts = [
      "MERN Stack Developer",
      "Associate Web Developer",
      "React.js Specialist",
    ];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    const animatedText = document.getElementById("animated-text");

    function type() {
      if (count === texts.length) {
        count = 0;
      }
      currentText = texts[count];
      letter = currentText.slice(0, ++index);

      animatedText.textContent = letter;

      if (letter.length === currentText.length) {
        setTimeout(erase, 2000);
      } else {
        setTimeout(type, 100);
      }
    }

    function erase() {
      letter = currentText.slice(0, --index);
      animatedText.textContent = letter;

      if (letter.length === 0) {
        count++;
        setTimeout(type, 300);
      } else {
        setTimeout(erase, 50);
      }
    }

    type();

    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <section id="home" className="section-shell py-10 sm:py-16">
      <div className="glass-panel relative overflow-hidden px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.12),transparent_28%)]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="order-2 space-y-6 lg:order-1">
            <span className="section-kicker">Associate Web Developer</span>
            <div className="space-y-4">
              <div className="space-y-3">
                <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Priyanshu Maheshwari
                </h1>
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-200 sm:text-base">
                  builds scalable web products with a strong frontend edge.
                </p>
              </div>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                MERN Stack Developer delivering dashboards, admin panels, HR
                systems, and user-first interfaces with React.js, TypeScript,
                Node.js, Express.js, and modern UI architecture.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                React.js
              </span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                TypeScript
              </span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                Node.js
              </span>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                Tailwind CSS
              </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-cyan-200 sm:text-base">
              <span className="font-medium text-white">Focused right now:</span>{" "}
              <span id="animated-text" className="font-medium"></span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:bg-white/5"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/-priyanshumaheshwari/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-white transition hover:border-cyan-300/40 hover:text-cyan-300"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://github.com/Priyanshu-704/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-white transition hover:border-cyan-300/40 hover:text-cyan-300"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.instagram.com/priyanshu.maheshwari.7315/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-white transition hover:border-cyan-300/40 hover:text-cyan-300"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-md">
            <div className="relative mx-auto aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 p-3 shadow-glow">
              <div className="absolute inset-x-10 bottom-0 top-10 rounded-full bg-cyan-400/20 blur-3xl" />
              <img
                src={mainImg}
                alt="Priyanshu Maheshwari portrait"
                className="relative h-full w-full rounded-[1.5rem] object-cover object-top animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
