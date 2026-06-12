import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Ethereal Experiences',
    category: 'WebGL / React',
    description: 'An immersive digital art gallery utilizing three.js for real-time rendering and react-spring for physics-based animations.',
    color: 'from-purple-500/20 to-indigo-500/20',
  },
  {
    id: 2,
    title: 'Neomorphic Dashboard',
    category: 'UI/UX / Vue',
    description: 'A financial dashboard exploring soft UI trends with dynamic, data-driven SVG charts and smooth state transitions.',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 3,
    title: 'Generative Typography',
    category: 'Creative Coding / Canvas',
    description: 'Interactive typography that reacts to user voice input, creating unique, downloadable posters in real-time.',
    color: 'from-orange-500/20 to-rose-500/20',
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative z-10 py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Selected Works</h2>
          <div className="mt-2 h-1 w-20 bg-indigo-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-3xl bg-zinc-900/80 border border-white/5 p-8 backdrop-blur-md overflow-hidden transition-all hover:border-white/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

              <div className="relative z-10 flex flex-col h-full">
                <span className="text-sm font-medium text-indigo-400 mb-4 tracking-wider uppercase">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                  {project.title}
                </h3>
                <p className="text-zinc-400 flex-grow">
                  {project.description}
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                    Explore Project
                  </span>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    className="text-white"
                  >
                    →
                  </motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
