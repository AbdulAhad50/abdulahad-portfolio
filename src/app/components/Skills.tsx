const Skills = () => {
  const skills = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
    Backend: ["Node.js", "Express", "PostgreSQL", "Firebase", "Python"],
    Tools: ["Git", "Docker", "AWS", "Figma", "Jest", "CI/CD"]
  };

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My tech stack is focused on performance, accessibility, and scalability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/50 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-800 pb-2">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <span key={skill} className="px-3 py-1.5 bg-slate-800 text-indigo-300 text-sm rounded-md font-medium border border-slate-700/50">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
