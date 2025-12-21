import Image from "next/image";

const About = () => (
  <section id="about" className="py-24 bg-slate-900/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
            <Image 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" 
              alt="Abdul Ahad" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              width={500}
              height={500}
            />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-12 h-0.5 bg-indigo-500"></span>
            {`About Me`}
          </h2>
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>{`Hello! My name is Abdul Ahad and I enjoy creating things that live on the internet. My interest in web development started back in 2012...</p>
            <p>Fast-forward to today, and I've worked at agencies, start-ups, and corporations focusing on accessible, inclusive products.</p>
            <p>Outside work, I enjoy spending time with my cat, reading sci-fi, or running around the city.`}</p>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 flex gap-12">
            <div>
              <h3 className="text-4xl font-bold text-white">08+</h3>
              <p className="text-slate-500 mt-1">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white">50+</h3>
              <p className="text-slate-500 mt-1">Projects Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
