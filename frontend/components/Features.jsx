import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Brain, Lock } from 'lucide-react';

const features = [
  {
    title: 'ResNet50 AI',
    description: 'State-of-the-art deep learning model trained on 10,000+ MRI scans for 98.5% accuracy.',
    icon: Brain,
    color: 'from-primary-500 to-primary-600',
  },
  {
    title: 'Instant Results',
    description: 'Get results in under 1 second with GPU-accelerated inference.',
    icon: Zap,
    color: 'from-yellow-400 to-yellow-500',
  },
  {
    title: 'Medical Grade',
    description: 'Trained on professionally annotated dataset with clinical validation.',
    icon: ShieldCheck,
    color: 'from-medical-success to-emerald-500',
  },
  {
    title: 'Privacy First',
    description: 'Zero data retention. Your scans are processed and deleted immediately.',
    icon: Lock,
    color: 'from-purple-500 to-purple-600',
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-gray-100 to-primary-100 bg-clip-text text-transparent mb-6"
          >
            Everything You Need
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Professional brain tumor detection powered by cutting-edge AI technology
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-3xl p-10 border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl cursor-pointer"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-r from-transparent via-white/20 to-transparent absolute -inset-2 rounded-3xl -m-8 group-hover:opacity-75 transition-opacity blur-xl animate-pulse-slow" />
                <div className="relative">
                  <div className={`w-20 h-20 mx-auto mb-8 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center shadow-2xl shadow-black/20 group-hover:shadow-primary-500/25 group-hover:scale-110 transition-all duration-500`}>
                    <Icon className="w-10 h-10 text-white drop-shadow-lg" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-lg text-white/80 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

