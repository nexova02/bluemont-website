import { motion } from 'framer-motion';

const stats = [
  { value: "50+", label: "Successful projects completed" },
  { value: "98%", label: "Client satisfaction rate" },
  { value: "3x", label: "Average conversion rate increase" },
];

export default function Stats() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden border-t border-bluemont-blue/30">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-bluemont-blue/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`pt-8 md:pt-0 ${i !== 0 ? 'md:pl-12' : ''}`}
              >
                <div className="font-heading text-6xl md:text-7xl font-bold text-white mb-4 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-bluemont-lightblue font-medium uppercase tracking-widest text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
