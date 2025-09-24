'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Award, Building2, MapPin } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="pt-24 pb-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Transformamos la Gestión del Talento en Tu{' '}
              <span className="gradient-text">Ventaja Competitiva</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Soluciones integrales de recursos humanos que impulsan el crecimiento de tu empresa en México
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gradient px-8 py-3 rounded-lg text-lg font-semibold flex items-center justify-center gap-2"
              >
                Agenda una Demo
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-lyntra-purple text-lyntra-purple px-8 py-3 rounded-lg text-lg font-semibold hover:bg-lyntra-purple hover:text-white transition-colors"
              >
                Ver Servicios
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center justify-center lg:justify-start gap-2"
              >
                <Building2 className="text-lyntra-purple" size={20} />
                <span className="text-sm text-gray-700">+500 empresas confían en nosotros</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center justify-center lg:justify-start gap-2"
              >
                <Award className="text-lyntra-purple" size={20} />
                <span className="text-sm text-gray-700">20 años de experiencia</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-center lg:justify-start gap-2"
              >
                <MapPin className="text-lyntra-purple" size={20} />
                <span className="text-sm text-gray-700">Cobertura nacional</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-lyntra-purple/20 to-lyntra-blue/20 rounded-full blur-3xl"></div>
              <svg className="w-full h-full" viewBox="0 0 400 400">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>

                <motion.circle
                  cx="100" cy="100" r="10"
                  fill="url(#gradient)"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.circle
                  cx="300" cy="100" r="12"
                  fill="url(#gradient)"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                />
                <motion.circle
                  cx="200" cy="200" r="15"
                  fill="url(#gradient)"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                />
                <motion.circle
                  cx="100" cy="300" r="10"
                  fill="url(#gradient)"
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2 }}
                />
                <motion.circle
                  cx="300" cy="300" r="13"
                  fill="url(#gradient)"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2.8 }}
                />

                <motion.path
                  d="M100,100 L300,100"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ repeat: Infinity, duration: 3, repeatType: "reverse" }}
                />
                <motion.path
                  d="M300,100 L200,200"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ repeat: Infinity, duration: 2.5, repeatType: "reverse" }}
                />
                <motion.path
                  d="M200,200 L100,300"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ repeat: Infinity, duration: 2.8, repeatType: "reverse" }}
                />
                <motion.path
                  d="M200,200 L300,300"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ repeat: Infinity, duration: 3.2, repeatType: "reverse" }}
                />
                <motion.path
                  d="M100,100 L200,200"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ repeat: Infinity, duration: 2.7, repeatType: "reverse" }}
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}