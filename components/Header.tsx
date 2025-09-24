'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <span className="text-3xl font-bold">
              L<span className="gradient-text">Y</span>NTRA
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#servicios" className="text-gray-700 hover:text-lyntra-purple transition-colors">
              Servicios
            </a>
            <a href="#beneficios" className="text-gray-700 hover:text-lyntra-purple transition-colors">
              Beneficios
            </a>
            <a href="#proceso" className="text-gray-700 hover:text-lyntra-purple transition-colors">
              Proceso
            </a>
            <a href="#contacto" className="text-gray-700 hover:text-lyntra-purple transition-colors">
              Contacto
            </a>
            <button className="btn-gradient px-6 py-2 rounded-lg font-semibold">
              Contactar Ahora
            </button>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              <a href="#servicios" className="text-gray-700 hover:text-lyntra-purple transition-colors">
                Servicios
              </a>
              <a href="#beneficios" className="text-gray-700 hover:text-lyntra-purple transition-colors">
                Beneficios
              </a>
              <a href="#proceso" className="text-gray-700 hover:text-lyntra-purple transition-colors">
                Proceso
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-lyntra-purple transition-colors">
                Contacto
              </a>
              <button className="btn-gradient px-6 py-2 rounded-lg font-semibold w-full">
                Contactar Ahora
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}