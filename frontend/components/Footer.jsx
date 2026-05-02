import Link from 'next/link';
import { Brain, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white/5 backdrop-blur-xl border-t border-white/20 mt-24 pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                AI BrainScan
              </span>
            </div>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Professional AI-powered brain tumor detection for healthcare professionals.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/80 hover:text-white transition-colors block">Home</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors block">About</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors block">Contact</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors block">Privacy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors block">Terms</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors block">Security</a></li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-12 h-12 bg-white/20 hover:bg-white/40 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Github className="w-6 h-6 text-white" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/20 hover:bg-white/40 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter className="w-6 h-6 text-white" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/20 hover:bg-white/40 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin className="w-6 h-6 text-white" />
              </a>
            </div>
            <p className="text-sm text-white/60">contact@brainscan.ai</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
          <p>&copy; 2024 AI BrainScan. All rights reserved. Built with ❤️ for medical innovation.</p>
        </div>
      </div>
    </footer>
  );
}

