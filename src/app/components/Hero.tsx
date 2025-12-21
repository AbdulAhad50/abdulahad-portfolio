

import { ChevronDownIcon } from "./icon";

const Hero = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full -z-10">
      <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[100px]"></div>
      <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[100px]"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 text-xs font-semibold tracking-wide uppercase mb-6">
        Available for hire
      </span>
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
        Building digital <br className="hidden md:block" /> <span className="gradient-text">experiences that matter.</span>
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
        {`I'm Alex, a Senior Frontend Engineer specialized in building accessible, pixel-perfect, and performant web applications.`}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#projects" className="px-8 py-3.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25">View Projects</a>
        <a href="#contact" className="px-8 py-3.5 rounded-lg bg-slate-800 text-white border border-slate-700 font-medium hover:bg-slate-700 transition-all">Contact Me</a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
        <a href="#about" aria-label="Scroll down">
          <ChevronDownIcon />
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
