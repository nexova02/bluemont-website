import { motion } from 'framer-motion';

const systems = [
  { title: "AI-first architecture", desc: "Built from the ground up to integrate deeply with modern LLMs and AI services." },
  { title: "Conversion focused pages", desc: "Data-driven layouts designed to guide users smoothly toward your primary goals." },
  { title: "Custom visual systems", desc: "Bespoke design tokens and components that perfectly reflect your brand's unique identity." },
  { title: "Post-launch tuning", desc: "Continuous monitoring and optimization to ensure peak performance and conversion rates." },
];

export default function About() {
  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full bg-bluemont-darkblue/20 blur-[150px] rounded-full z-0 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="sticky top-32"
          >
            <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tighter mb-6">Systems over<br/>templates.</h2>
            <p className="text-gray-400 font-light text-lg md:text-xl max-w-md leading-relaxed">
              We don't just build pages; we engineer robust visual systems that scale with your ambitions. Every pixel serves a purpose.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {systems.map((system, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="magnetic glass-card p-8 rounded-3xl group hover:border-bluemont-blue/50 transition-colors duration-500"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-bluemont-blue/20 transition-colors duration-500">
                  <div className="w-2 h-2 rounded-full bg-white group-hover:bg-bluemont-blue shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:shadow-[0_0_15px_#3886E1] transition-all duration-500"></div>
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-3">{system.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{system.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
