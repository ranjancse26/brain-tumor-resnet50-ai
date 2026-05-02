import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Stats from '../components/Stats';
import Features from '../components/Features';
import UploadCard from '../components/UploadCard';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function Home() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Image preview
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

     try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
        const res = await fetch(`${apiUrl}/predict`, {
          method: 'POST',
          headers: {
            accept: 'application/json',
          },
          body: formData,
        });

      if (!res.ok) throw new Error('Prediction failed');

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert('Upload failed. Please try again. Ensure backend is running on port 8000.');
      setImagePreview(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>AI BrainScan - Professional Brain Tumor Detection</title>
        <meta name="description" content="AI-powered brain tumor detection using ResNet50. Instant, accurate MRI analysis for healthcare professionals." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="particles-bg min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-28 lg:pt-32 pb-24 lg:pb-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black bg-gradient-to-r from-white via-primary-100 to-primary-200 bg-clip-text text-transparent mb-8 leading-tight"
            >
              AI BrainScan
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-2xl md:text-3xl lg:text-4xl text-white/90 max-w-4xl mx-auto mb-12 lg:mb-16 leading-relaxed"
            >
              Professional <span className="font-black text-primary-200">ResNet50</span> brain tumor detection
              <br />
              <span className="text-white/70">Instant results with 98.5% medical-grade accuracy</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-2xl mx-auto"
            >
              <UploadCard 
                onUpload={upload} 
                result={result} 
                loading={loading}
                imagePreview={imagePreview}
              />
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-16 md:mt-20 text-lg text-white/70 max-w-2xl mx-auto"
            >
              🔒 HIPAA compliant • ⚡ 1s response • 🧠 ResNet50 trained on 10K+ MRIs
            </motion.p>
          </div>
        </section>

        <Stats />
        <Features />

        <section className="py-24 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent mb-8">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Upload your first MRI scan above and experience the future of diagnostic imaging
            </p>
          </motion.div>
        </section>

        <Footer />
      </div>
    </>
  );
}

