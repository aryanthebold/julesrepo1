import { motion } from 'framer-motion';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 bg-zinc-950/50 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <motion.h2 variants={itemVariants} className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
              Who I Am
            </motion.h2>
            <motion.p variants={itemVariants} className="text-lg text-zinc-400 mb-4">
              I'm a passionate developer focused on creating immersive and interactive digital experiences. I blend design principles with cutting-edge technology to build websites that aren't just functional, but memorable.
            </motion.p>
            <motion.p variants={itemVariants} className="text-lg text-zinc-400">
              My expertise lies in modern frontend frameworks, 3D graphics on the web, and crafting smooth, performant animations. I believe the best products emerge from the intersection of aesthetics and engineering.
            </motion.p>
          </div>

          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group">
             {/* A placeholder for an abstract generative element or image.
                 Since we have a global 3D background, we'll make this a glassmorphic container
                 with some internal decorative elements */}
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 opacity-50 transition-opacity duration-500 group-hover:opacity-100 mix-blend-overlay" />
             <div className="absolute inset-0 flex items-center justify-center p-8">
               <motion.div
                 initial={{ rotate: 0 }}
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="w-48 h-48 border border-white/20 rounded-full border-dashed"
               />
               <motion.div
                 initial={{ rotate: 360 }}
                 animate={{ rotate: 0 }}
                 transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                 className="absolute w-32 h-32 border border-indigo-400/30 rounded-full border-dashed"
               />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
