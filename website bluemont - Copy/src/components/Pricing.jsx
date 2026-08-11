import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';

const plans = [
  {
    name: 'Essential',
    price: '$499',
    description: 'Perfect for getting started with a high-end digital presence.',
    features: [
      '5-Page Premium Website',
      'Landing, About, Services, FAQ',
      'CTA Booking Integration',
      'External Booking Redirect*'
    ],
    note: '*Requires external software subscription',
    buttonText: 'Start Essential',
    popular: false
  },
  {
    name: 'Business',
    price: '$799',
    description: 'The complete package with native booking architecture.',
    features: [
      'Everything in Essential',
      'Custom Booking Dashboard',
      'Native Appointment Handling',
      'Premium Visual Upgrades'
    ],
    note: 'No 3rd-party booking fees',
    buttonText: 'Start Business',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Bespoke systems built from the ground up for scale.',
    features: [
      'Dedicated Strategy Meeting',
      'Fully Custom Architecture',
      'Bespoke Design Systems',
      'Custom Quoted Scope'
    ],
    note: 'Tailored timeline & pricing',
    buttonText: 'Book Consultation',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-4 sm:px-8 relative bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4 block">(005) Investment</span>
            <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">Pricing<br/>Plans.</h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className={`relative rounded-[2rem] p-8 md:p-10 flex flex-col justify-between ${
                plan.popular 
                  ? 'bg-gradient-to-b from-bluemont-darkblue/40 to-bluemont-blue/10 border border-bluemont-blue/30 shadow-[0_0_30px_rgba(56,134,225,0.15)]' 
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2">
                  <span className="bg-bluemont-blue text-white text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">Most Popular</span>
                </div>
              )}

              <div>
                <h3 className="font-heading font-bold text-2xl uppercase tracking-tight mb-2">{plan.name}</h3>
                <p className="text-gray-400 font-light text-sm mb-8 h-10">{plan.description}</p>
                
                <div className="mb-8 border-b border-white/10 pb-8">
                  <div className="font-heading font-black text-6xl tracking-tighter text-white">
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-4 mb-12">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="text-bluemont-lightblue shrink-0 mt-0.5" size={18} />
                      <span className="font-sans text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-sans font-semibold tracking-widest text-xs text-gray-500 uppercase mb-4 text-center">
                  {plan.note}
                </div>
                <Magnetic className="w-full">
                  <a 
                    href="#contact"
                    className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-sans font-bold transition-all duration-300 cursor-none ${
                      plan.popular 
                        ? 'bg-white text-black hover:bg-gray-200' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span>{plan.buttonText}</span>
                    <ArrowRight size={18} />
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
