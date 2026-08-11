import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { num: '001', title: 'Discovery', desc: 'Deep dive into your business goals, brand identity, and target audience to create a strategic foundation.' },
  { num: '002', title: 'Strategy', desc: 'Our team develops a comprehensive plan tailored to your unique needs and market position.' },
  { num: '003', title: 'Design', desc: 'We craft stunning visuals and intuitive user experiences that captivate your audience.' },
  { num: '004', title: 'Development', desc: 'Our engineers build your site with cutting-edge technology and AI integrations.' },
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-4 sm:px-8 relative bg-transparent">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
        
        <div className="md:w-1/3 relative">
          <div className="sticky top-40">
             <span className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4 block">(003) Our Method</span>
             <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">The<br/>Process.</h2>
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col space-y-[30vh]">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
          <div className="h-[10vh]"></div>
        </div>

      </div>
    </section>
  );
}

function StepCard({ step }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <motion.div ref={ref} style={{ opacity, scale }} className="flex flex-col md:flex-row gap-8 items-start">
      <div className="font-heading font-black text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-800">
        {step.num}
      </div>
      <div className="pt-4 md:pt-6">
        <h3 className="font-heading text-4xl font-bold uppercase mb-6 text-white">{step.title}</h3>
        <p className="text-xl text-gray-400 font-light leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}
