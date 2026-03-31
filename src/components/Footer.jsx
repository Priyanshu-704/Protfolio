import React from 'react';

const Footer = () => {
  return (
    <footer className="section-shell pb-10 pt-6">
      <div className="glass-panel px-6 py-8 sm:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold text-white">Priyanshu Maheshwari</h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
              MERN Stack Developer focused on building scalable dashboards,
              polished interfaces, and reliable web applications.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href="https://www.linkedin.com/in/-priyanshumaheshwari/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-300">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/Priyanshu-704/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-300">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://www.instagram.com/priyanshu.maheshwari.7315/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-300">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><a href="#home" className="transition hover:text-cyan-300">Home</a></li>
              <li><a href="#about" className="transition hover:text-cyan-300">About</a></li>
              <li><a href="#journey" className="transition hover:text-cyan-300">Journey</a></li>
              <li><a href="#projects" className="transition hover:text-cyan-300">Projects</a></li>
              <li><a href="#skills" className="transition hover:text-cyan-300">Skills</a></li>
              <li><a href="#contact" className="transition hover:text-cyan-300">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a href="https://www.google.com/maps/place/Jaipur,+Rajasthan,+India" target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-300">
                  <i className="fas fa-map-marker-alt"></i> Jaipur, Rajasthan, India
                </a>
              </li>
              <li>
                <a href="mailto:priyanshumaheshwari704@gmail.com" className="transition hover:text-cyan-300">
                  <i className="fas fa-envelope"></i> priyanshumaheshwari704@gmail.com
                </a>
              </li>
              <li><a href="tel:+919772882976" className="transition hover:text-cyan-300"><i className="fas fa-phone-alt"></i> +91 9772882976</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-5 text-sm text-slate-400">
          <p>&copy; 2026 Priyanshu Maheshwari. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
