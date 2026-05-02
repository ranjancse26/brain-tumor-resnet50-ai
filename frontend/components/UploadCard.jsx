import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Loader2, AlertCircle, CheckCircle2, Image } from 'lucide-react';
import clsx from 'clsx';

export default function UploadCard({ onUpload, result, loading, imagePreview }) {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white/90 backdrop-blur-3xl rounded-3xl shadow-2xl p-12 lg:p-16 border border-white/50 hover:shadow-3xl transition-all duration-500">
      <div className="text-center mb-12 lg:mb-16">
        <div className="w-28 h-28 lg:w-32 lg:h-32 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-3xl mx-auto mb-8 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500">
          <Upload className="w-16 h-16 lg:w-20 lg:h-20 text-white drop-shadow-lg" />
        </div>
        <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600 bg-clip-text text-transparent mb-4">
          Brain Tumor Detection
        </h2>
        <p className="text-2xl text-gray-700 font-medium">Powered by ResNet50 Deep Learning</p>
      </div>

      {/* Upload Area */}
      <div className="space-y-6">
        <label className="block w-full cursor-pointer group relative">
          <input 
            type="file" 
            className="hidden" 
            accept="image/*"
            onChange={onUpload}
            disabled={loading}
          />
          <div className={clsx(
            "relative w-full h-80 lg:h-96 border-4 border-dashed rounded-3xl p-12 lg:p-16 text-center group-hover:border-primary-500 transition-all duration-500 flex flex-col items-center justify-center",
            loading ? "border-gray-300 bg-gradient-to-br from-gray-50/70 to-white/70" : "border-gray-300 hover:border-primary-400 bg-gradient-to-br from-white/80 to-gray-50/80 hover:shadow-2xl hover:-translate-y-2"
          )}>
            {loading ? (
              <>
                <Loader2 className="w-20 h-20 lg:w-24 lg:h-24 text-primary-600 animate-spin mb-6" />
                <p className="text-2xl font-bold text-gray-800">AI Analyzing Your Scan...</p>
                <p className="text-lg text-gray-600 mt-2">ResNet50 processing in progress</p>
              </>
            ) : imagePreview ? (
              <>
                <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary-500/30 bg-gradient-to-br from-primary-500/5 to-primary-600/5">
                  <img 
                    src={imagePreview} 
                    alt="Upload preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xl font-semibold text-primary-700 mt-6">Image ready for analysis</p>
              </>
            ) : (
              <>
                <div className="w-24 h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-500 group-hover:scale-110 transition-all duration-300 shadow-xl">
                  <Image className="w-12 h-12 lg:w-14 lg:h-14 text-white" />
                </div>
                <div>
                  <p className="text-3xl lg:text-4xl font-black text-gray-800 mb-4 group-hover:text-primary-700 transition-colors">
                    Click to Upload MRI
                  </p>
                  <p className="text-xl text-gray-600">PNG, JPG, JPEG (max 10MB)</p>
                </div>
              </>
            )}
          </div>
        </label>
      </div>

      {/* Results */}
      {result && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className={clsx(
            'mt-12 lg:mt-16 p-10 lg:p-12 rounded-3xl shadow-2xl border-4 transition-all duration-700 backdrop-blur-xl',
            result.tumor 
              ? 'bg-gradient-to-r from-red-50/90 via-orange-50/90 to-red-100/90 border-medical-danger/40' 
              : 'bg-gradient-to-r from-emerald-50/90 via-green-50/90 to-emerald-100/90 border-medical-success/40'
          )}
        >
          <div className="flex items-start space-x-6 mb-8">
            <div className={clsx(
              'w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl border-4 flex-shrink-0 p-4',
              result.tumor 
                ? 'bg-medical-danger/10 text-medical-danger border-medical-danger/30' 
                : 'bg-medical-success/10 text-medical-success border-medical-success/30'
            )}>
              {result.tumor ? (
                <AlertCircle className="w-12 h-12" />
              ) : (
                <CheckCircle2 className="w-12 h-12" />
              )}
            </div>
            <div>
              <h3 className="text-4xl lg:text-5xl font-black mb-2 lg:mb-4">
                {result.tumor ? '🧠 Tumor Detected' : '✅ No Tumor Found'}
              </h3>
              <p className="text-2xl text-gray-700 font-semibold">
                {result.tumor ? 'Potential abnormality identified' : 'Clear scan confirmed'}
              </p>
            </div>
          </div>

          {/* Probabilities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 p-8 bg-white/60 rounded-2xl backdrop-blur-xl border border-white/50">
            <div className="text-center lg:text-left">
              <p className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-2">Tumor Probability</p>
              <p className="text-5xl lg:text-6xl font-black text-medical-danger">
                {Math.round(result.tumor_probability * 100)}%
              </p>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-2">Healthy Probability</p>
              <p className="text-5xl lg:text-6xl font-black text-medical-success">
                {Math.round(result.no_tumor_probability * 100)}%
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-white/50 rounded-xl backdrop-blur">
              <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Threshold</p>
              <p className="text-2xl font-bold text-primary-700">{result.threshold.toFixed(3)}</p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl backdrop-blur">
              <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Confidence</p>
              <p className="text-2xl font-bold text-primary-700">{Math.round(result.confidence * 100)}%</p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl backdrop-blur">
              <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Model</p>
              <p className="text-2xl font-bold text-primary-700">ResNet50</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t-4 border-white/30 text-center">
            <p className="text-lg text-gray-700 font-medium">
              ⚠️ This is AI assistance only. Always consult with a medical professional for diagnosis.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

