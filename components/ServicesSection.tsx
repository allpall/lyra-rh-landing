'use client'

import { motion } from 'framer-motion'
import {
  Search,
  Calculator,
  Users,
  GraduationCap,
  Lightbulb,
  BarChart3,
  ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Search,
    title: 'Reclutamiento y Selección',
    description: 'Encontramos el talento ideal para tu organización con procesos innovadores y tecnología de punta',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Calculator,
    title: 'Administración de Nómina',
    description: 'Gestión completa de nómina con cumplimiento fiscal garantizado y reportes en tiempo real',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Outsourcing de Personal',
    description: 'Administración integral de tu fuerza laboral con reducción de costos operativos hasta 30%',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: GraduationCap,
    title: 'Capacitación y Desarrollo',
    description: 'Programas personalizados que potencian las habilidades de tu equipo',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Lightbulb,
    title: 'Consultoría de RH',
    description: 'Asesoría estratégica para optimizar tus procesos de recursos humanos',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: BarChart3,
    title: 'Software HRMS',
    description: 'Plataforma digital para gestionar todo el ciclo de vida del empleado',
    color: 'from-indigo-500 to-purple-500',
  },
]

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones completas para cada necesidad de tu empresa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg card-hover group"
              >
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <a
                  href="#contacto"
                  className="inline-flex items-center text-lyntra-purple hover:text-lyntra-blue transition-colors font-semibold"
                >
                  Conocer más
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}