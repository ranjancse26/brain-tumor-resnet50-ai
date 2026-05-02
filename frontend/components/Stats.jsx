import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShieldCheck, Zap, Brain, Users } from 'lucide-react';
import clsx from 'clsx';

const stats = [
  { value: '98.5', suffix: '%', label: 'Accuracy', icon: ShieldCheck, color: 'text-medical-success' },
  { value: '10K+', suffix: '', label: 'Scans Analyzed', icon: Brain, color: 'text-primary-600' },
  { value: '0.8', suffix: 's', label: 'Avg Response', icon: Zap, color: 'text-yellow-500' },
  { value: '100%', suffix: '', label: 'Secure', icon: Users, color: 'text-medical-danger' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-white/10 backdrop-blur-xl rounded-3xl mx-4 lg:mx-0 my-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-6">
            Medical Grade Precision
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Trusted by healthcare professionals worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group text-center p-8 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-xl border border-white/30 hover:border-white/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500/20 to-primary-600/20 group-hover:from-primary-500/30 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all">
                  <Icon className={clsx('w-10 h-10', stat.color)} />
                </div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4 animate-pulse-slow">
                  {stat.value}
                  <span className="text-2xl font-normal text-white/80">{stat.suffix}</span>
                </div>
                <p className="text-lg text-white/90 font-medium capitalize">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

