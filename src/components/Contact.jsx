import React from 'react';

const contactItems = [
  {
    icon: 'fas fa-map-marker-alt',
    title: 'Location',
    href: 'https://www.google.com/maps/place/Jaipur,+Rajasthan,+India',
    label: 'Jaipur, Rajasthan, India',
  },
  {
    icon: 'fas fa-envelope',
    title: 'Email',
    href: 'mailto:priyanshumaheshwari704@gmail.com',
    label: 'priyanshumaheshwari704@gmail.com',
  },
  {
    icon: 'fas fa-phone-alt',
    title: 'Phone',
    href: 'tel:+919772882976',
    label: '+91 9772882976',
  },
];

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setTimeout(() => {
      form.reset();
    }, 2000);
  };

  return (
    <section id="contact" className="section-shell py-10 sm:py-16">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel p-6 sm:p-8">
          <span className="section-kicker">Contact</span>
          <h2 className="section-title">Let&apos;s talk about product, frontend, or full-stack work.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
            Have a product idea, frontend role, or full-stack opportunity to discuss? Feel free to reach out.
          </p>

          <form
            id="contactForm"
            onSubmit={handleSubmit}
            action="https://formsubmit.co/priyanshumaheshwari704@gmail.com"
            method="POST"
            className="mt-8 space-y-4"
          >
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="Subject"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
            <textarea
              id="message"
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            ></textarea>
            <button
              type="submit"
              className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <div className="space-y-4">
            {contactItems.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
                <div className="flex items-start gap-4">
                  <i className={`${item.icon} mt-1 text-cyan-300`}></i>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="mt-2 inline-block text-slate-300 transition hover:text-cyan-300"
                    >
                      {item.label}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
