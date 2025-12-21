import {GithubIcon} from './icon';

const Contact = () => (
  <section id="contact" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-bold text-white mb-6">Get In Touch</h2>
      <p className="text-slate-400 mb-12 max-w-xl mx-auto">
        {`I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!`}
      </p>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl">
        <form className="space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
              <input type="text" id="name" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
              <input type="email" id="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="john@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
            <textarea id="message" rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="Hello, I'd like to talk about..."></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 w-full md:w-auto">
              Send Message
            </button>
          </div>
        </form>
      </div>

      <div className="mt-16 flex justify-center space-x-8">
        <a href="#" className="text-slate-400 hover:text-white transition-colors"><GithubIcon /></a>
      </div>

      <footer className="mt-16 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Alex Sterling. All rights reserved.</p>
      </footer>
    </div>
  </section>
);

export default Contact;
