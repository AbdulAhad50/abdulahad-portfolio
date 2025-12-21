const Experience = () => {
  const jobs = [
    {
      company: "TechNova Systems",
      role: "Senior Frontend Engineer",
      period: "2021 - Present",
      description: "Leading the frontend team in migrating a legacy monolithic app to micro-frontends using Next.js and Module Federation. Load times improved by 40%."
    },
    {
      company: "Creative Pulse Agency",
      role: "Frontend Developer",
      period: "2018 - 2021",
      description: "Collaborated with designers to deliver high-fidelity UIs for over 20 clients. Implemented complex animations using WebGL and GSAP."
    },
    {
      company: "StartUp Inc",
      role: "Junior Web Developer",
      period: "2016 - 2018",
      description: "Assisted in developing a SaaS dashboard. Responsible for bug fixes, UI components, and integrating third-party APIs."
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Work Experience</h2>
        <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-12">
          {jobs.map((job, i) => (
            <div key={i} className="relative pl-8 md:pl-12">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-900"></span>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{job.role}</h3>
                <span className="text-sm font-mono text-indigo-400">{job.period}</span>
              </div>
              <div className="text-lg font-medium text-slate-300 mb-4">{job.company}</div>
              <p className="text-slate-400 leading-relaxed">{job.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
