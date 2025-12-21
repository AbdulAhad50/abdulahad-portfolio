import Image from 'next/image';
import { ExternalLinkIcon } from './icon';




const Projects = () => {
  const projects = [
    { title: "FinDash Analytics", description: "A financial dashboard visualizing stock trends.", tags: ["React", "D3.js", "Node.js", "MongoDB"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", link: "#" },
    { title: "E-Commerce Core", description: "Headless e-commerce solution with advanced cart logic.", tags: ["Next.js", "TypeScript", "Stripe", "Tailwind"], image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", link: "#" },
    { title: "TaskFlow AI", description: "Productivity app integrating LLMs for task automation.", tags: ["React", "OpenAI API", "Firebase", "Redux"], image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", link: "#" }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-slate-400">A selection of my recent work.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors">
            View all archive <ExternalLinkIcon />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                <Image src={p.image} alt={p.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" width={500} height={500}/>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{p.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">{p.tags.map(tag => <span key={tag} className="text-xs font-mono text-slate-500">{tag}</span>)}</div>
                <a href={p.link} className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-indigo-400 transition-colors">
                  View Project <ExternalLinkIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
