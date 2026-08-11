import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';

const projects = [
  { id: 1, name: 'Aura MedSpa', year: '2026', category: 'AI Booking Site', col: 'col-span-12 md:col-span-7', mt: 'mt-0', image: '/medspa-site.png', link: '#' },
  { id: 2, name: 'VaultFinance', year: '2025', category: 'AI Dashboard', col: 'col-span-12 md:col-span-5', mt: 'md:mt-32', link: '#' },
  { id: 3, name: 'PulseHealth', year: '2024', category: 'Healthcare AI', col: 'col-span-12 md:col-span-5', mt: 'mt-0', link: '#' },
  { id: 4, name: 'NEXOVA LeadDesk', year: '2026', category: 'AI Outreach Platform', col: 'col-span-12 md:col-span-7', mt: 'md:-mt-32', image: '/nexova-site.png', link: 'https://nexova.leadesk.org' },
];

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-32 px-4 sm:px-8 relative bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4 block">(002) Selected Work</span>
            <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">Featured<br/>Projects.</h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative group cursor-pointer ${project.col} ${project.mt}`}
              onClick={() => setSelectedProject(project)}
            >
              <div 
                className="w-full rounded-[2rem] overflow-hidden bg-white/5 shadow-xl aspect-[4/3] md:aspect-square relative flex items-center justify-center"
              >
                {/* Background Media */}
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover z-0 transform group-hover:scale-105 group-hover:blur-md transition-all duration-700 ease-out"
                  />
                ) : (
                  <video 
                    src="/hero-video.mp4" 
                    muted 
                    loop 
                    playsInline 
                    onMouseOver={e => e.target.play()}
                    onMouseOut={e => {e.target.pause(); e.target.currentTime = 0;}}
                    className="absolute inset-0 w-full h-full object-cover z-0 transform group-hover:scale-105 group-hover:blur-md transition-all duration-700 ease-out"
                  ></video>
                )}
                
                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-700 z-10 pointer-events-none"></div>
                
                {/* Visit Site Button */}
                <div className="relative z-20 opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <Magnetic>
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-black font-sans font-bold px-8 py-4 rounded-full flex items-center gap-2 hover:bg-gray-200 cursor-none"
                      onClick={(e) => { e.stopPropagation(); }}
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight size={20} />
                    </a>
                  </Magnetic>
                </div>
              </div>
              
              <div className="mt-6 flex justify-between items-center px-2">
                <div>
                  <h3 className="font-heading font-bold text-2xl uppercase tracking-tight mb-1">{project.name}</h3>
                  <p className="font-sans font-semibold tracking-widest text-xs text-gray-500">{project.year}</p>
                </div>
                <span className="font-sans font-semibold tracking-widest text-xs text-gray-400 border border-white/10 rounded-full px-4 py-2 uppercase">{project.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
