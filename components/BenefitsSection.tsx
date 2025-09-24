'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const companyBenefits = [
  'Reducción de costos operativos hasta 40%',
  'Cumplimiento legal y fiscal garantizado',
  'Procesos más eficientes y digitalizados',
  'Métricas y reportes en tiempo real',
  'Escalabilidad según tu crecimiento',
]

const employeeBenefits = [
  'Onboarding digital y eficiente',
  'Portal de autoservicio 24/7',
  'Pagos puntuales y transparentes',
  'Planes de desarrollo profesional',
  'Mejor experiencia del empleado',
]

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Por Qué <span className="gradient-text">Lyntra RH</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generamos valor tanto para tu empresa como para tus empleados
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-lyntra-purple/5 to-lyntra-blue/5 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-lyntra-purple to-lyntra-blue rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-xl">🏢</span>
              </div>
              Para tu Empresa
            </h3>
            <ul className="space-y-4">
              {companyBenefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                    <Check className="text-white" size={14} />
                  </div>
                  <span className="ml-3 text-gray-700">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-lyntra-blue/5 to-lyntra-purple/5 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-lyntra-blue to-lyntra-purple rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-xl">👥</span>
              </div>
              Para tus Empleados
            </h3>
            <ul className="space-y-4">
              {employeeBenefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                    <Check className="text-white" size={14} />
                  </div>
                  <span className="ml-3 text-gray-700">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-semibold mb-8">Comenzar es Muy Simple</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { number: '1', title: 'Diagnóstico Inicial', desc: 'Analizamos tus necesidades específicas de RH' },
              { number: '2', title: 'Propuesta Personalizada', desc: 'Diseñamos soluciones a la medida de tu empresa' },
              { number: '3', title: 'Implementación', desc: 'Ejecutamos con acompañamiento continuo' },
              { number: '4', title: 'Optimización Continua', desc: 'Mejoramos constantemente los procesos' },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-lyntra-purple to-lyntra-blue rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
                    {step.number}
                  </div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600 text-center">{step.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-lyntra-purple to-lyntra-blue -translate-x-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}