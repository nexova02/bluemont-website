import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function BentoGrid() {
  return (
    <section className="py-32 px-4 sm:px-8 relative bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
           <span className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4 block">(004) Performance & Architecture</span>
           <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Systems<br/>At Scale.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 h-auto md:h-[90vh]">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 rounded-[2rem] bg-white/5 border border-white/10 p-10 flex flex-col justify-between relative overflow-hidden group hover:border-white/20 transition-colors"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-bluemont-blue/20 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="relative z-10">
              <div className="font-sans font-semibold tracking-widest text-sm text-gray-500 mb-2">METRIC 01</div>
              <div className="font-heading font-black text-8xl md:text-[10rem] leading-none tracking-tighter text-white">50+</div>
            </div>
            <div className="relative z-10 mt-12 md:mt-0">
              <h3 className="font-heading text-2xl font-bold uppercase mb-2">Projects Shipped</h3>
              <p className="text-gray-400 font-light max-w-sm">Successful high-end AI websites launched globally.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-1 rounded-[2rem] bg-gradient-to-r from-bluemont-darkblue/40 to-bluemont-blue/10 border border-white/10 p-8 flex flex-col justify-center relative overflow-hidden hover:border-white/20 transition-colors"
          >
            <div className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4">SYSTEMS</div>
            <h3 className="font-heading text-3xl font-bold uppercase mb-2">AI-First Architecture</h3>
            <p className="text-gray-400 font-light max-w-md">Built to integrate deeply with modern LLMs and real-time AI services seamlessly.</p>
            <ArrowUpRight className="absolute top-8 right-8 text-white/20" size={48} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-1 md:row-span-1 rounded-[2rem] bg-white/5 border border-white/10 p-8 flex flex-col justify-center items-center text-center group hover:bg-white/10 transition-colors"
          >
            <div className="font-heading font-black text-6xl text-white mb-2">98%</div>
            <div className="text-xs font-sans font-semibold tracking-widest text-gray-500 uppercase tracking-widest">Satisfaction</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="md:col-span-1 md:row-span-1 rounded-[2rem] bg-white/5 border border-white/10 p-8 flex flex-col justify-center items-center text-center group hover:bg-bluemont-blue/20 transition-colors cursor-pointer"
          >
            <div className="font-heading font-black text-6xl text-bluemont-lightblue mb-2">3x</div>
            <div className="text-xs font-sans font-semibold tracking-widest text-white uppercase tracking-widest">Conversion Uplift</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:col-span-4 md:row-span-1 rounded-[2rem] bg-white/5 border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden hover:border-white/20 transition-colors"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
            <div className="z-10 md:w-1/2 mb-6 md:mb-0">
              <div className="font-sans font-semibold tracking-widest text-sm text-gray-500 mb-4">DESIGN TOKENS</div>
              <h3 className="font-heading text-4xl font-bold uppercase mb-4">Custom Visual Systems</h3>
              <p className="text-gray-400 font-light">Bespoke design components engineered to perfection.</p>
            </div>
            
            <div className="z-10 flex gap-4 pr-10">
               <div className="w-16 h-16 rounded-full bg-bluemont-blue shadow-[0_0_30px_#3886E1] animate-pulse"></div>
               <div className="w-16 h-16 rounded-full bg-bluemont-darkblue mix-blend-screen -ml-8"></div>
               <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 -ml-8"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
