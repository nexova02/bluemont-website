import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-4 sm:px-6 relative bg-gradient-to-b from-[#01000B] to-[#000116]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
              Ready to build<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-bluemont-lightblue to-bluemont-blue">the future?</span>
            </h2>
            <p className="text-gray-400 font-light text-xl mb-12 max-w-md">
              Partner with Bluemont to engineer a cinematic digital presence that converts.
            </p>

            <div className="space-y-4 mb-12">
              {['Premium AI integrations', 'Cinematic visual design', 'Conversion-optimized flows'].map((trust) => (
                <div key={trust} className="flex items-center space-x-3 text-gray-300">
                  <CheckCircle2 size={20} className="text-bluemont-blue" />
                  <span className="font-light">{trust}</span>
                </div>
              ))}
            </div>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm max-w-md">
              <p className="text-sm font-light text-gray-300 italic mb-4">"Bluemont transformed our generic SaaS into a premium experience. Our conversions tripled in the first month."</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                <div>
                  <div className="text-sm font-bold text-white">Sarah Jenkins</div>
                  <div className="text-xs text-bluemont-lightblue">CEO, OrbitSaaS</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-[2rem]"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bluemont-blue transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Email</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bluemont-blue transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Project Details</label>
                <textarea rows="4" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bluemont-blue transition-colors resize-none" placeholder="Tell us about your goals..."></textarea>
              </div>
              <Magnetic className="w-full block">
                <button className="w-full bg-white text-black font-bold text-lg rounded-xl py-4 flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors group cursor-none">
                  <span>Submit Inquiry</span>
                  <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
              </Magnetic>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
