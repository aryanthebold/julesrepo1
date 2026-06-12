import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section id="contact" className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl mb-8">
            Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">extraordinary.</span>
          </h2>

          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-semibold text-zinc-900 shadow-sm hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
          >
            Say Hello
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-sm text-zinc-500"
        >
          <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
