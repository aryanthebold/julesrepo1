import { Background } from './components/Background';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

function App() {
  return (
    <main className="relative bg-zinc-950 min-h-screen text-zinc-50 selection:bg-indigo-500/30 font-sans">
      <Background />
      <div className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}

export default App;
