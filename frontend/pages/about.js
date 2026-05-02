import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Brain, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  return (
    <>
      <Head>
        <title>About - AI BrainScan</title>
        <meta name="description" content="Learn about our AI-powered brain tumor detection platform" />
      </Head>
      
      <div className="particles-bg min-h-screen">
        <Navbar />
        
        <main className="pt-24 lg:pt-28 pb-24">
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-primary-100 to-primary-200 bg-clip-text text-transparent mb-8"
            >
              About AI BrainScan
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
            >
              Professional medical AI for brain tumor detection powered by ResNet50 deep learning.
            </motion.p>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-lg text-white/90 leading-relaxed mb-8">
                  To democratize access to world-class medical imaging analysis through AI, enabling faster diagnosis and better patient outcomes worldwide.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-3 px-4 py-2 bg-primary-500/20 rounded-2xl border border-primary-500/30">
                    <ShieldCheck className="w-5 h-5 text-primary-400" />
                    <span className="font-medium text-primary-100">98.5% Accuracy</span>
                  </div>
                  <div className="flex items-center space-x-3 px-4 py-2 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span className="font-medium text-emerald-100">1s Response</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-primary-500/10 to-primary-600/10 backdrop-blur-xl rounded-2xl p-6 border border-primary-500/20 text-center group hover:scale-105 transition-all">
                  <Brain className="w-16 h-16 mx-auto mb-4 text-primary-400 group-hover:rotate-12 transition-transform" />
                  <h3 className="text-xl font-bold text-white mb-2">ResNet50</h3>
                  <p className="text-white/80">Deep learning CNN architecture</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/20 text-center group hover:scale-105 transition-all">
                  <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
                  <h3 className="text-xl font-bold text-white mb-2">HIPAA Ready</h3>
                  <p className="text-white/80">Privacy compliant processing</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image/Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="relative w-full h-96 bg-gradient-to-br from-primary-500/20 via-white/10 to-medical-danger/20 rounded-3xl backdrop-blur-xl border border-white/30 shadow-2xl animate-pulse-slow">
                <div className="absolute inset-8 bg-gradient-to-r from-primary-500 to-medical-success rounded-2xl shadow-xl transform rotate-12 scale-110" />
                <div className="absolute top-12 left-12 w-24 h-24 bg-white/20 rounded-2xl border-4 border-white/40" />
                <div className="absolute bottom-12 right-12 w-32 h-32 bg-primary-400/30 rounded-full blur-xl animate-float" />
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

