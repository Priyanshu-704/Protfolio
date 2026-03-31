import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isActive, setIsActive] = useState(false);
  const navItems = ['home', 'about', 'journey', 'projects', 'skills', 'contact'];

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.scrollY;

      sections.forEach(section => {
        if (
          scrollPosition >= section.offsetTop - 300 &&
          scrollPosition < section.offsetTop + section.offsetHeight - 300
        ) {
          const id = section.getAttribute('id');
          document.querySelector(`.nav-link[href="#${id}"]`)?.classList.add('active');
        } else {
          const id = section.getAttribute('id');
          document.querySelector(`.nav-link[href="#${id}"]`)?.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4">
        <div className="glass-panel flex items-center justify-between px-4 py-3 sm:px-6">
          <a href="#home" className="text-lg font-semibold tracking-[0.2em] text-white sm:text-xl">
            PRIYANSHU
          </a>

          <nav
            className={`absolute left-4 right-4 top-[calc(100%+0.75rem)] rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-glow transition-all duration-300 md:static md:left-auto md:right-auto md:top-auto md:block md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
              isActive ? 'block' : 'hidden md:block'
            }`}
          >
            <ul className="flex flex-col gap-4 md:flex-row md:items-center md:gap-7">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    onClick={() => setIsActive(false)}
                    className="nav-link text-sm font-medium capitalize tracking-wide text-slate-200 transition hover:text-cyan-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isActive}
            onClick={toggleMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/40 hover:bg-white/10 md:hidden"
          >
            <span className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-current transition ${isActive ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${isActive ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${isActive ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
